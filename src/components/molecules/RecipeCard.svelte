<script>
  import DifficultyBadge from '../atoms/DifficultyBadge.svelte';
  import RecipePortrait from '../atoms/RecipePortrait.svelte';
  import RecipeRating from '../atoms/RecipeRating.svelte';

  let { recipe, eager, placeholder = false } = $props();

  const titleStyle = 'mb-2 min-h-[2.4em] text-sm leading-[1.2] sm:text-base lg:text-lg';
</script>

<article class="group relative flex h-full flex-col pt-[clamp(2.5rem,13vw,3.25rem)] md:pt-[clamp(3rem,6vw,4.5rem)]">
  <div class="flex h-full flex-col rounded-2xl bg-white px-3.5 pb-3.5 sm:px-4 sm:pb-4 md:px-[1.125rem]">
    <div class="mx-auto -mt-[clamp(2.5rem,13vw,3.25rem)] mb-3.5 md:-mt-[clamp(3rem,6vw,4.5rem)] md:mb-4">
      <RecipePortrait image={recipe?.image} {eager} {placeholder} />
    </div>

    {#if placeholder}
      <div class={[titleStyle, 'pt-0.5']}>
        <span class="block h-[.95em] w-[85%] rounded-sm bg-skeleton"></span>
      </div>
    {:else}
      <h2 class={[titleStyle, 'font-extrabold tracking-[-0.02em]']}>
        <a href={recipe.href} class="rounded-sm after:absolute after:inset-0 after:rounded-2xl group-hover:text-brand group-hover:underline group-hover:underline-offset-2">
          {recipe.name}
        </a>
      </h2>
    {/if}

    <div class="mt-auto flex min-h-4 items-center justify-between gap-1.5 text-xs sm:min-h-5 sm:text-sm">
      {#if placeholder}
        <span class="h-3.5 w-[32%] rounded-sm bg-skeleton-muted"></span>
        <span class="h-3.5 w-[19%] rounded-sm bg-skeleton-muted"></span>
      {:else}
        <span class="min-w-0 break-words text-muted">{recipe.cuisine}</span>
        <RecipeRating rating={recipe.rating} />
      {/if}
    </div>

    <div class="mt-2.5 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 border-t border-outline/60 pt-2.5 text-xs font-bold sm:mt-3 sm:pt-3 sm:text-sm">
      {#if placeholder}
        <span class="h-3.5 w-[34%] rounded-sm bg-skeleton-muted"></span>
        <span class="h-5 w-[30%] rounded-full bg-skeleton-muted"></span>
      {:else}
        <span>{recipe.minutes} menit</span>
        <DifficultyBadge difficulty={recipe.difficulty} />
      {/if}
    </div>
  </div>
</article>
