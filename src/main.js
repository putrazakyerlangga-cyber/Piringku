import '@fontsource-variable/dm-sans';
import { mount } from 'svelte';
import './app.css';
import RecipeDetailPage from './pages/RecipeDetailPage.svelte';
import RecipePage from './pages/RecipePage.svelte';

const { pathname } = window.location;
const base = import.meta.env.BASE_URL;
const route = pathname.slice(base.length).replace(/\/+$/, '');
const recipeKey = route.match(/^resep\/([^/]+)$/)?.[1];
const target = document.getElementById('app');

if (route) {
  mount(RecipeDetailPage, { target, props: { recipeKey } });
} else {
  mount(RecipePage, { target });
}

