<script>
  import Pagination from '../components/molecules/Pagination.svelte';
  import RecipeStatusPanel from '../components/molecules/RecipeStatusPanel.svelte';
  import RecipeGrid from '../components/organisms/RecipeGrid.svelte';
  import RecipeHeader from '../components/organisms/RecipeHeader.svelte';
  import RecipeToolbar from '../components/organisms/RecipeToolbar.svelte';
  import RecipeCatalog from '../components/templates/RecipeCatalog.svelte';
  import { categories, getRecipeIndex, getRecipePage, mealTypes, pageSize, sortOptions } from '../data/recipeApi.js';

  const comparators = {
    rating: (a, b) => b.rating - a.rating,
    time: (a, b) => a.minutes - b.minutes,
    name: (a, b) => a.name.localeCompare(b.name, 'id'),
  };

  let query = $state('');
  let category = $state(categories[0]);
  let sort = $state(sortOptions[0].value);
  let page = $state(1);
  let request = $state(null);
  let retry = $state(0);

  const pages = new Map();
  const searchTerm = $derived(query.trim());
  const normalizedQuery = $derived(searchTerm.toLocaleLowerCase('id'));
  const allRecipes = $derived(Boolean(normalizedQuery) || category !== categories[0] || sort !== sortOptions[0].value);
  const requestKey = $derived(allRecipes ? 'index' : page);
  const data = $derived(request?.key === requestKey ? request.data : null);
  const failed = $derived(request?.key === requestKey && request.failed);

  $effect(() => {
    const key = requestKey;
    void retry;

    if (pages.has(key)) {
      request = { key, data: pages.get(key) };
      return;
    }

    request = null;
    const controller = new AbortController();
    const { signal } = controller;
    const load = key === 'index' ? getRecipeIndex(signal) : getRecipePage(key, signal);
    const minimumLoadingTime = new Promise((resolve) => {
      const timer = setTimeout(resolve, 5_000);
      signal.addEventListener('abort', () => {
        clearTimeout(timer);
        resolve();
      }, { once: true });
    });

    load.then(async (data) => {
      await minimumLoadingTime;
      if (signal.aborted) return;
      pages.set(key, data);
      request = { key, data };
    }).catch(() => {
      if (!signal.aborted) request = { key, failed: true };
    });

    return () => controller.abort();
  });

  const matchingRecipes = $derived.by(() => {
    if (!data) return [];
    if (!allRecipes) return data.recipes;

    const results = data.recipes.filter((recipe) =>
      (category === categories[0] || recipe.mealTypes.includes(mealTypes[category])) &&
      recipe.name.toLocaleLowerCase('id').includes(normalizedQuery),
    );

    return comparators[sort] ? results.sort(comparators[sort]) : results;
  });

  const total = $derived(allRecipes ? matchingRecipes.length : (data?.total ?? 0));
  const pageCount = $derived(Math.ceil(total / pageSize));
  const offset = $derived((page - 1) * pageSize);
  const visibleRecipes = $derived(allRecipes ? matchingRecipes.slice(offset, offset + pageSize) : matchingRecipes);

  function changeCategory(value) {
    category = value;
    page = 1;
  }

  function changeSort(value) {
    sort = value;
    page = 1;
  }

  function changePage(value) {
    if (value === page) return;
    page = value;

    const catalog = document.getElementById('daftar-resep');
    if (catalog.getBoundingClientRect().top < 0) catalog.scrollIntoView();
  }

  function clearSearch() {
    query = '';
    page = 1;
    document.getElementById('recipe-search')?.focus();
  }

  function resetFilters() {
    changeCategory(categories[0]);
    changeSort(sortOptions[0].value);
  }
</script>

<RecipeCatalog>
  {#snippet header()}
    <RecipeHeader bind:query onsearch={() => (page = 1)} />
  {/snippet}

  {#snippet toolbar()}
    <RecipeToolbar {categories} {category} oncategorychange={changeCategory} {sort} {sortOptions} onsortchange={changeSort} />
  {/snippet}

  {#snippet results()}
    {#if failed}
      <RecipeStatusPanel
        failed
        title="Resep gagal dimuat"
        message="Periksa koneksi internet, lalu coba lagi."
        actionLabel="Coba lagi"
        onaction={() => (retry += 1)}
      />
    {:else}
      <RecipeGrid
        recipes={visibleRecipes}
        query={searchTerm}
        loading={!data}
        onclear={clearSearch}
        onreset={category !== categories[0] ? resetFilters : undefined}
      />
    {/if}
  {/snippet}

  {#snippet footer()}
    {#if data && visibleRecipes.length > 0}
      <p role="status" class="text-[.8125rem] text-muted">
        Menampilkan {offset + 1}–{offset + visibleRecipes.length} dari {total} resep
      </p>
      <Pagination {page} {pageCount} onpagechange={changePage} />
    {/if}
  {/snippet}
</RecipeCatalog>
