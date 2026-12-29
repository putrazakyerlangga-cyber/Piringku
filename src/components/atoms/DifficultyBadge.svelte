<script>
  let { difficulty } = $props();

  const colors = {
    Mudah: 'bg-easy text-easy-text',
    Sedang: 'bg-medium text-medium-text',
    Sulit: 'bg-red-100 text-red-800',
  };
</script>

<span class={[
  'rounded-full px-3 py-0.5 text-xs font-semibold',
  colors[difficulty] ?? 'bg-outline/30 text-ink',
]}>
  {difficulty}
</span>

