<script>
  import SearchIcon from '../atoms/SearchIcon.svelte';

  let { value = $bindable(''), onsearch } = $props();

  function handleSubmit(event) {
    event.preventDefault();
    onsearch();
  }
</script>

<form role="search" onsubmit={handleSubmit} class="flex min-w-0 items-center gap-2.5 rounded-xl bg-white p-1.5 pl-4 text-ink shadow-sm">
  <span class="text-muted"><SearchIcon /></span>
  <input
    id="recipe-search"
    type="search"
    aria-label="Cari nama resep"
    placeholder="Cari nama resep"
    bind:value
    oninput={onsearch}
    class="min-h-9 min-w-0 flex-1 rounded px-0.5 text-sm placeholder:text-muted focus-visible:outline-offset-0"
  />
  <button type="submit" class="min-h-9 shrink-0 rounded-lg bg-sun px-5 text-sm font-extrabold text-ink transition-colors hover:bg-amber-300">
    Cari
  </button>
</form>

