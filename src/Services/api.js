const BASE_URL = "https://www.themealdb.com/api/json/v1/1/";

export const fetchRecipesByIngredient = async (ingredient) => {
  const res = await fetch(`${BASE_URL}filter.php?i=${ingredient}`);
  const data = await res.json();
  return data.meals || [];
};

export const fetchRecipeById = async (id) => {
  const res = await fetch(`${BASE_URL}lookup.php?i=${id}`);
  const data = await res.json();
  return data.meals[0];
};