<script>
  import RecipeCard from '../molecules/RecipeCard.svelte';
  import RecipeStatusPanel from '../molecules/RecipeStatusPanel.svelte';

  let { recipes, query, onclear, onreset, loading = false } = $props();
</script>

<p aria-live="polite" class="sr-only">
  {#if loading}
    Memuat resep…
  {:else if recipes.length === 0}
    Tidak ada hasil untuk ditampilkan.
  {/if}
</p>

{#if loading || recipes.length > 0}
  <section aria-label="Daftar resep" aria-busy={loading}>
    <ul aria-hidden={loading} class="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 sm:gap-y-6 md:grid-cols-4 lg:gap-x-6 lg:gap-y-6">
      {#if loading}
        {#each [1, 2, 3, 4] as _}
          <li class="min-w-0">
            <RecipeCard placeholder />
          </li>
        {/each}
      {:else}
        {#each recipes as recipe, index (recipe.id)}
          <li class="min-w-0">
            <RecipeCard {recipe} eager={index < 4} />
          </li>
        {/each}
      {/if}
    </ul>
  </section>
{:else}
  <RecipeStatusPanel
    title={query ? `Tidak ada resep “${query}”` : 'Tidak ada resep'}
    message={query ? 'Coba nama lain, misalnya “chicken” atau “pasta”.' : onreset && 'Coba pilih kategori lain.'}
    actionLabel={query ? 'Hapus pencarian' : 'Tampilkan semua resep'}
    onaction={query ? onclear : onreset}
  />
{/if}

