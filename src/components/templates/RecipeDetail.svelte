<script>
  import RecipePortrait from '../atoms/RecipePortrait.svelte';
  import IngredientList from '../organisms/IngredientList.svelte';
  import RecipeInstructions from '../organisms/RecipeInstructions.svelte';
  import RecipeSummary from '../organisms/RecipeSummary.svelte';

  let { recipe } = $props();
</script>

<main class="page-wrap pb-12 md:pb-16">
  <div class="grid items-end gap-6 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)] md:gap-[clamp(1.75rem,5vw,4rem)]">
    <div class="mx-auto -mt-11 w-[min(68vw,15rem)] md:mx-0 md:-mt-[clamp(3.5rem,7vw,5.25rem)] md:w-full md:max-w-[26rem]">
      <RecipePortrait image={recipe.image} eager variant="detail" />
    </div>

    <RecipeSummary {recipe} />
  </div>

  <div class="mt-8 grid items-start gap-4 md:mt-[clamp(2rem,4.8vw,3.75rem)] md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)] md:gap-6">
    <IngredientList ingredients={recipe.detail.ingredients} />
    <RecipeInstructions steps={recipe.detail.steps} />
  </div>
</main>
