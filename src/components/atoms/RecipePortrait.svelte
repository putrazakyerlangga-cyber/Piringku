<script>
  let { image, eager, variant = 'card', placeholder = false } = $props();
</script>

<div class={[
  'flex items-center justify-center rounded-full bg-white',
  placeholder ? 'border-outline' : 'border-plate',
  variant === 'detail'
    ? 'aspect-square w-full border-[5px] p-2.5 ring-4 ring-white md:border-[8px] md:p-3 md:ring-[6px]'
    : 'size-[clamp(5.5rem,30vw,8.25rem)] border-[3px] p-1.5 md:size-[clamp(7rem,15vw,11.25rem)] md:border-4 md:p-2',
]}>
  {#if placeholder}
    <span class="size-full rounded-full bg-skeleton"></span>
  {:else}
    <img
      src={image}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      decoding={variant === 'detail' ? 'auto' : 'async'}
      width="320"
      height="320"
      class="aspect-square size-full rounded-full object-cover"
    />
  {/if}
</div>

