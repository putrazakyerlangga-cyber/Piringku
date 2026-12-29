<script>
  let { title, message, actionLabel, onaction } = $props();
</script>

<div class="rounded-2xl bg-white px-5 py-12 text-center sm:py-16">
  <p role="status" class="text-lg font-extrabold">{title}</p>
  {#if message}
    <p class="mt-2 text-sm text-muted">{message}</p>
  {/if}
  {#if onaction}
    <button type="button" onclick={onaction} class="mt-5 min-h-10 rounded-lg bg-brand px-4 text-sm font-bold text-white transition-colors hover:bg-ink">
      {actionLabel}
    </button>
  {/if}
</div>
