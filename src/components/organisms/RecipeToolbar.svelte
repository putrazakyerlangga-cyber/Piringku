<script>
  import CategoryButton from '../atoms/CategoryButton.svelte';
  import SortSelect from '../molecules/SortSelect.svelte';

  let { categories, category, oncategorychange, sort, sortOptions, onsortchange } = $props();
</script>

<div class="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center md:gap-4">
  <div role="group" aria-label="Kategori resep" class="flex flex-wrap gap-2">
    {#each categories as label (label)}
      <CategoryButton {label} active={label === category} onclick={() => oncategorychange(label)} />
    {/each}
  </div>

  <SortSelect value={sort} options={sortOptions} onchange={(event) => onsortchange(event.currentTarget.value)} />
</div>

