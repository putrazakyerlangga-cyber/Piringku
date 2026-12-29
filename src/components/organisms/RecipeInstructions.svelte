<script>
  let { steps } = $props();
</script>

<section aria-labelledby="instructions-title" class="rounded-2xl bg-white p-5 sm:p-6">
  <h2 id="instructions-title" class="mb-2 border-b border-outline/55 pb-2 text-xl leading-tight font-extrabold tracking-tight sm:text-2xl">Cara membuat</h2>
  <ol role="list" class="space-y-3.5">
    {#each steps as step, index}
      <li class="flex items-start gap-3.5 text-sm leading-5 sm:text-[.9375rem]">
        <span aria-hidden="true" class="grid size-8 shrink-0 place-items-center rounded-full border-2 border-plate text-sm font-extrabold text-plate">{index + 1}</span>
        <span class="pt-1.5">{step}</span>
      </li>
    {/each}
  </ol>
</section>
