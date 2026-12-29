<script>
  let { title, message, actionLabel, onaction, failed = false, primaryHeading = false } = $props();
  const titleId = $props.id();
  const titleStyle = 'text-xl leading-tight font-extrabold tracking-tight [overflow-wrap:anywhere] sm:text-[1.625rem]';
</script>

<section aria-labelledby={titleId} class="grid min-h-88 place-items-center px-4 py-10 text-center sm:min-h-104 sm:py-12">
  <div class="flex w-full max-w-xl flex-col items-center">
    <div aria-hidden="true" class="relative mb-5 size-28 sm:mb-6 sm:size-36">
      <div class="absolute inset-0 grid place-items-center rounded-full border-[5px] border-plate bg-white sm:border-[6px]">
        <div class="size-2/3 rounded-full border-[3px] border-skeleton"></div>
      </div>
      {#if failed}
        <div class="absolute inset-0 bg-canvas [clip-path:polygon(54%_0,60%_0,52%_22%,65%_40%,46%_58%,57%_76%,49%_100%,43%_100%,51%_76%,39%_58%,57%_39%,46%_23%)]"></div>
      {/if}
    </div>

    <div role={failed ? 'alert' : undefined}>
      {#if primaryHeading}
        <h1 id={titleId} class={titleStyle}>{title}</h1>
      {:else}
        <h2 id={titleId} class={titleStyle}>{title}</h2>
      {/if}
      {#if message}
        <p class="mt-2 text-sm text-muted sm:text-base">{message}</p>
      {/if}
    </div>

    {#if onaction}
      <button type="button" onclick={onaction} class="mt-5 min-h-11 rounded-lg bg-brand px-6 text-sm font-bold text-white transition-colors hover:bg-ink sm:mt-6">
        {actionLabel}
      </button>
    {/if}
  </div>
</section>
