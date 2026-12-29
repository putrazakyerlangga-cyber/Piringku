const recipesUrl = 'https://dummyjson.com/recipes';
const listFields = 'id,name,image,cuisine,difficulty,rating,mealType,prepTimeMinutes,cookTimeMinutes';
const difficulties = { Easy: 'Mudah', Medium: 'Sedang', Hard: 'Sulit' };

export const pageSize = 5;

export const mealTypes = {
  Sarapan: 'Breakfast',
  'Makan siang': 'Lunch',
  'Makan malam': 'Dinner',
  'Pencuci mulut': 'Dessert',
};

export const categories = ['Semua', ...Object.keys(mealTypes)];

export const sortOptions = [
  { value: 'default', label: 'Urutan awal' },
  { value: 'rating', label: 'Rating tertinggi' },
  { value: 'time', label: 'Waktu tercepat' },
  { value: 'name', label: 'Nama A–Z' },
];

function toRecipe(data) {
  return {
    id: data.id,
    name: data.name,
    cuisine: data.cuisine,
    mealTypes: data.mealType,
    rating: data.rating,
    minutes: data.prepTimeMinutes + data.cookTimeMinutes,
    difficulty: difficulties[data.difficulty] ?? data.difficulty,
    image: data.image,
    href: `${import.meta.env.BASE_URL}resep/${data.id}`,
  };
}

async function getJson(url, signal) {
  const response = await fetch(url, { signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`DummyJSON HTTP ${response.status}`);
  return response.json();
}

async function getRecipes(parameters, signal) {
  const query = new URLSearchParams(parameters);
  const payload = await getJson(`${recipesUrl}?${query}`, signal);

  if (!Array.isArray(payload?.recipes) || !Number.isInteger(payload.total)) {
    throw new Error('Invalid DummyJSON recipe list');
  }

  return { total: payload.total, recipes: payload.recipes.map(toRecipe) };
}

export function getRecipePage(page, signal) {
  const parameters = { limit: pageSize };
  if (page > 1) parameters.skip = (page - 1) * pageSize;
  return getRecipes(parameters, signal);
}

export function getRecipeIndex(signal) {
  return getRecipes({ limit: 0, select: listFields }, signal);
}

export async function getRecipeDetail(key, signal) {
  let id = key;

  // Resolve links published before the catalog switched to DummyJSON IDs.
  if (!/^[1-9]\d*$/.test(key)) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(key)) return null;
    const { recipes } = await getRecipeIndex(signal);
    id = recipes.find(({ name }) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-') === key)?.id;
    if (!id) return null;
  }

  const data = await getJson(`${recipesUrl}/${id}`, signal);
  if (!data) return null;

  if (!Array.isArray(data.ingredients) || !Array.isArray(data.instructions)) {
    throw new Error('Invalid DummyJSON recipe detail');
  }

  return {
    ...toRecipe(data),
    detail: {
      cook: data.cookTimeMinutes,
      servings: data.servings,
      calories: data.caloriesPerServing,
      ingredients: data.ingredients,
      steps: data.instructions,
      reviews: data.reviewCount,
      tag: data.tags.find((tag) => tag.toLowerCase() !== data.cuisine.toLowerCase()),
    },
  };
}
