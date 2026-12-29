<script>
  let { page, pageCount, onpagechange } = $props();

  const numberStyle = 'grid min-h-9 min-w-9 place-items-center rounded-lg px-2 text-[.8125rem] font-bold transition-colors';

  const items = $derived.by(() => {
    if (pageCount <= 5) return Array.from({ length: pageCount }, (_, index) => index + 1);
    if (page <= 3) return [1, 2, 3, 'after', pageCount];
    if (page >= pageCount - 2) return [1, 'before', pageCount - 2, pageCount - 1, pageCount];
    return [1, 'before', page - 1, page, page + 1, 'after', pageCount];
  });
</script>

{#if pageCount > 1}
  <nav aria-label="Halaman resep" class="flex flex-wrap items-center justify-start gap-1.5 sm:justify-end">
    <button
      type="button"
      disabled={page === 1}
      onclick={() => onpagechange(page - 1)}
      class="min-h-9 rounded-lg bg-white px-2.5 text-[.8125rem] font-bold transition-colors hover:bg-brand/10 disabled:bg-transparent disabled:text-muted sm:px-3"
    >
      Sebelumnya
    </button>

    {#each items as item (item)}
      {#if typeof item === 'number'}
        <button
          type="button"
          aria-label={`Halaman ${item}`}
          aria-current={page === item ? 'page' : undefined}
          onclick={() => onpagechange(item)}
          class={[numberStyle, page === item ? 'bg-brand text-white' : 'bg-white hover:bg-brand/10']}
        >
          {item}
        </button>
      {:else}
        <span aria-hidden="true" class="px-0.5 text-xs text-muted">…</span>
      {/if}
    {/each}

    <button
      type="button"
      disabled={page === pageCount}
      onclick={() => onpagechange(page + 1)}
      class="min-h-9 rounded-lg bg-white px-2.5 text-[.8125rem] font-bold transition-colors hover:bg-brand/10 disabled:bg-transparent disabled:text-muted sm:px-3"
    >
      Berikutnya
    </button>
  </nav>
{/if}

