<script>
  let { label, active, onclick } = $props();
</script>

<button
  type="button"
  aria-pressed={active}
  {onclick}
  class={[
    'min-h-9 rounded-full border px-3.5 py-1.5 text-[.8125rem] font-bold transition-colors sm:px-4',
    active ? 'border-ink bg-ink text-white' : 'border-outline hover:border-brand hover:bg-white/60',
  ]}
>
  {label}
</button>

