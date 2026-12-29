<script>
  let { ingredients } = $props();
</script>

<section aria-labelledby="ingredients-title" class="rounded-2xl bg-white p-5 sm:p-6">
  <h2 id="ingredients-title" class="mb-2 text-xl leading-tight font-extrabold tracking-tight sm:text-2xl">Bahan</h2>
  <ul class="divide-y divide-outline/55 border-t border-outline/55">
    {#each ingredients as ingredient}
      <li>
        <label class="flex min-h-11 cursor-pointer items-start gap-3 py-2.5 text-sm leading-5 hover:text-brand sm:text-[.9375rem]">
          <input type="checkbox" class="peer mt-0.5 size-[1.125rem] shrink-0 accent-brand" />
          <span class="peer-checked:text-muted peer-checked:line-through">{ingredient}</span>
        </label>
      </li>
    {/each}
  </ul>
</section>
