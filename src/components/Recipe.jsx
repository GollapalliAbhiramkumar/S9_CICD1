import React, { useState } from "react";
import axios from "axios";

const Recipe = () => {
  const [food, setFood] = useState("");
  const [recipe, setRecipe] = useState(null);

  const findRecipe = async () => {
    if (!food.trim()) return;

    const res = await axios.get(
      "https://www.themealdb.com/api/json/v1/1/search.php",
      { params: { s: food } }
    );

    setRecipe(res.data.meals ? res.data.meals[0] : null);
  };

  return (
    <div style={ui.card}>
      <h2>🍽 Recipe Finder</h2>
      <input
        placeholder="Enter food name"
        value={food}
        onChange={(e) => setFood(e.target.value)}
        style={ui.input}
      />
      <button onClick={findRecipe} style={ui.button}>
        Search Recipe
      </button>

      {recipe && (
        <>
          <h4>{recipe.strMeal}</h4>
          <p>{recipe.strInstructions.substring(0, 250)}...</p>
        </>
      )}
    </div>
  );
};

const ui = {
  card: {
    width: "350px",
    margin: "40px auto",
    background: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#f59e0b",
    color: "#fff",
    border: "none",
    borderRadius: "8px"
  }
};

export default Recipe;
