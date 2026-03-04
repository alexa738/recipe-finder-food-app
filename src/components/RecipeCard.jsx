import React, { useState, useEffect } from "react";

export default function RecipeCard({ recipe, onClick }) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsFav(favs.some(item => item.idMeal === recipe.idMeal));
  }, [recipe.idMeal]);

  const toggleFavorite = () => {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFav) {
      favs = favs.filter(item => item.idMeal !== recipe.idMeal);
    } else {
      favs.push(recipe);
    }

    localStorage.setItem("favorites", JSON.stringify(favs));
    setIsFav(!isFav);
  };

  return (
    <div className="col-md-4 mb-4">
      <div className="card h-100 shadow-sm rounded">

        <img
          src={recipe.strMealThumb}
          className="card-img-top"
          alt={recipe.strMeal}
          onClick={onClick}
          style={{ cursor: "pointer" }}
        />

        <div className="card-body text-center">
          <h5 className="card-title">{recipe.strMeal}</h5>

          <button
            className={`btn mt-2 ${isFav ? "btn-danger" : "btn-outline-danger"}`}
            onClick={toggleFavorite}
          >
            {isFav ? "❤️ Remove" : "🤍 Favorite"}
          </button>
        </div>

      </div>
    </div>
  );
}