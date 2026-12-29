<script>
  let { rating } = $props();
</script>

<span class="inline-flex shrink-0 items-center gap-1 font-extrabold">
  <svg aria-hidden="true" viewBox="0 0 16 16" class="size-3.5 text-amber-400" fill="currentColor" stroke="#bc7a15" stroke-width=".65" stroke-linejoin="round">
    <path d="m8 1.2 2.02 4.22 4.65.62-3.4 3.22.84 4.64L8 11.65 3.89 13.9l.84-4.64L1.33 6.04l4.65-.62L8 1.2Z" />
  </svg>
  <span class="sr-only">Rating</span>
  {rating.toFixed(1)}
  <span class="sr-only">dari 5</span>
</span>
