<script>
  import DifficultyBadge from '../atoms/DifficultyBadge.svelte';
  import RecipeRating from '../atoms/RecipeRating.svelte';

  let { recipe } = $props();

  const { detail } = $derived(recipe);
  const statistics = $derived([
    { label: 'Persiapan', value: `${recipe.minutes - detail.cook} menit` },
    { label: 'Memasak', value: `${detail.cook} menit` },
    { label: 'Untuk', value: `${detail.servings} porsi` },
    { label: 'Per porsi', value: `${detail.calories} kkal` },
  ]);
</script>

<div class="min-w-0 pb-0.5">
  <h1 class="text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.12] font-black tracking-[-0.045em]">
    {recipe.name}
  </h1>

  <div class="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm sm:mt-4">
    <div class="flex items-center gap-1.5">
      <RecipeRating rating={recipe.rating} />
      {#if detail.reviews}
        <span class="text-muted">dari {detail.reviews} ulasan</span>
      {/if}
    </div>

    <DifficultyBadge difficulty={recipe.difficulty} />
    {#if detail.tag}
      <span class="rounded-full bg-outline/30 px-3 py-0.5 text-xs font-semibold">{detail.tag}</span>
    {/if}
    <span class="rounded-full bg-outline/30 px-3 py-0.5 text-xs font-semibold">{recipe.cuisine}</span>
  </div>

  <dl class="mt-4 grid grid-cols-2 gap-x-3 gap-y-3.5 border-t border-ink pt-4 min-[380px]:grid-cols-4 md:mt-5 md:pt-5">
    {#each statistics as statistic (statistic.label)}
      <div class="flex flex-col-reverse gap-0.5">
        <dt class="text-xs text-muted sm:text-sm">{statistic.label}</dt>
        <dd class="text-base leading-tight font-extrabold lg:text-[1.35rem]">{statistic.value}</dd>
      </div>
    {/each}
  </dl>
</div>
