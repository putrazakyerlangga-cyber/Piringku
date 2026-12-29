<script>
  import BrandMark from '../molecules/BrandMark.svelte';
</script>

<header class="h-32 bg-brand pt-6 text-white md:h-[clamp(9rem,16vw,12rem)]">
  <div class="page-wrap flex items-center justify-between gap-3">
    <BrandMark />
    <a href={import.meta.env.BASE_URL} class="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-white/60 px-3.5 text-xs font-bold transition-colors hover:bg-white hover:text-brand sm:px-4 sm:text-sm">
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" class="size-3.5">
        <path d="m10 3-5 5 5 5" />
      </svg>
      Semua resep
    </a>
  </div>
</header>
