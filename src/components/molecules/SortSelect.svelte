<script>
  let { value, options, onchange } = $props();
</script>

<label class="flex shrink-0 items-center gap-2.5 text-[.8125rem] text-muted">
  <span>Urutkan</span>
  <span class="relative">
    <select
      {value}
      {onchange}
      class="min-h-9 min-w-40 appearance-none rounded-lg border border-outline bg-white py-1.5 pr-9 pl-3 text-[.8125rem] font-bold text-ink hover:border-brand"
    >
      {#each options as option (option.value)}
        <option value={option.value}>{option.label}</option>
      {/each}
    </select>
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" class="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-ink" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="m4 6 4 4 4-4" />
    </svg>
  </span>
</label>

