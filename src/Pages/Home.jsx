import React, { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import RecipeDetails from "../components/RecipeDetail";

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then(res => res.json())
      .then(data => setCategories(data.categories));
  }, []);

  const handleSearch = () => {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
      .then(res => res.json())
      .then(data => setRecipes(data.meals || []));
  };

  const handleCategory = (category) => {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      .then(res => res.json())
      .then(data => setRecipes(data.meals || []));
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark shadow">
        <div className="container">
          <span className="navbar-brand mb-0 h1">🍴 Recipe Finder</span>
        </div>
      </nav>

      <div className="container my-4">

        <SearchBar
          search={search}
          setSearch={setSearch}
          handleSearch={handleSearch}
        />

        {/* Category Dropdown */}
        <select
          className="form-select my-3 shadow-sm"
          onChange={(e) => handleCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          {categories.map(cat => (
            <option key={cat.idCategory} value={cat.strCategory}>
              {cat.strCategory}
            </option>
          ))}
        </select>

        <div className="row">
          {recipes.length === 0 ? (
            <p className="text-center text-muted">
              No recipes found...
            </p>
          ) : (
            recipes.map(recipe => (
              <RecipeCard
                key={recipe.idMeal}
                recipe={recipe}
                onClick={() => setSelectedRecipe(recipe)}
              />
            ))
          )}
        </div>

        {selectedRecipe && (
          <RecipeDetails
            recipe={selectedRecipe}
            onClose={() => setSelectedRecipe(null)}
          />
        )}

      </div>
    </>
  );
}