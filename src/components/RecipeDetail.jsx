import React from "react";

export default function RecipeDetails({ recipe, onClose }) {
  return (
    <div className="card mt-4 shadow p-3">
      <button className="btn btn-secondary mb-3" onClick={onClose}>
        Close
      </button>

      <h3 className="text-center mb-3">{recipe.strMeal}</h3>

      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="img-fluid rounded mb-3"
      />

      <p>{recipe.strInstructions}</p>
    </div>
  );
}