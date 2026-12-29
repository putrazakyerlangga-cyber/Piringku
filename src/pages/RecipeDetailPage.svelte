<script>
  import RecipeNotice from '../components/molecules/RecipeNotice.svelte';
  import RecipeStatusPanel from '../components/molecules/RecipeStatusPanel.svelte';
  import RecipeDetailHeader from '../components/organisms/RecipeDetailHeader.svelte';
  import RecipeDetail from '../components/templates/RecipeDetail.svelte';
  import { getRecipeDetail } from '../data/recipeApi.js';

  let { recipeKey } = $props();
  let recipe = $state(null);
  let status = $state('loading');
  let retry = $state(0);

  $effect(() => {
    void retry;

    if (!recipeKey) {
      status = 'missing';
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    status = 'loading';

    getRecipeDetail(recipeKey, signal).then((data) => {
      if (signal.aborted) return;
      recipe = data;
      status = data ? 'ready' : 'missing';
    }).catch(() => {
      if (!signal.aborted) status = 'failed';
    });

    return () => controller.abort();
  });
</script>

<svelte:head>
  <title>{recipe?.name ?? (status === 'missing' ? 'Resep tidak ditemukan' : 'Detail resep')} — Piringku</title>
</svelte:head>

<RecipeDetailHeader />

{#if status === 'ready'}
  <RecipeDetail {recipe} />
{:else if status === 'missing'}
  <main class="page-wrap py-14">
    <h1 class="text-3xl font-extrabold">Resep tidak ditemukan</h1>
    <p class="mt-2 text-muted">Kembali ke daftar untuk memilih resep lainnya.</p>
  </main>
{:else}
  <main class="page-wrap py-8">
    {#if status === 'failed'}
      <RecipeStatusPanel
        failed
        primaryHeading
        title="Resep gagal dimuat"
        message="Periksa koneksi internet, lalu coba lagi."
        actionLabel="Coba lagi"
        onaction={() => (retry += 1)}
      />
    {:else}
      <RecipeNotice title="Memuat detail resep…" />
    {/if}
  </main>
{/if}
