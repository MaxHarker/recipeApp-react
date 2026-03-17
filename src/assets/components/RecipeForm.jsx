import { useState } from "react";
import "./RecipeForm.css";
import useHttp from "../hooks/useHttp";

function RecipeForm({ onAddRecipe }) {
  const [name, setName] = useState("");
  const [ingredientInput, setIngredientInput] = useState("");
  const [ingredients, setIngredients] = useState([]);
  const [directions, setDirections] = useState("");

  const { isLoading, error, sendRequest: sendRecipeRequest } = useHttp();

  const addIngredientHandler = () => {
    const trimmed = ingredientInput.trim();
    if (!trimmed || ingredients.includes(trimmed)) return;
    setIngredients((prev) => [...prev, trimmed]);
    setIngredientInput("");
  };

  const removeIngredientHandler = (index) => {
    setIngredients((prev) => prev.filter((_, i) => i !== index));
  };

  const submitHandler = (event) => {
    event.preventDefault();
    const recipeData = { name, ingredients, directions };

    const applyData = () => {
      alert("Recipe saved!");
      setName("");
      setIngredients([]);
      setIngredientInput("");
      setDirections("");
      if (onAddRecipe) onAddRecipe();
    };

    sendRecipeRequest(
      {
        url: "https://recipe-app-2698d-default-rtdb.firebaseio.com/recipes.json",
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: recipeData,
      },
      applyData
    );
  };

  return (
    <form onSubmit={submitHandler} className="recipe-form">
      <h2>Add Recipe</h2>

      {/* Name */}
      <div className="form-group">
        <label>Recipe Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      {/* Ingredients */}
      <div className="form-group">
        <label>Ingredients</label>
        <div className="ingredient-input">
          <input
            type="text"
            value={ingredientInput}
            onChange={(e) => setIngredientInput(e.target.value)}
            placeholder="Enter ingredient"
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addIngredientHandler();
              }
            }}
          />
          <button type="button" onClick={addIngredientHandler} disabled={!ingredientInput.trim()}>
            Add
          </button>
        </div>

        <ul className="ingredient-list">
          {ingredients.map((item, index) => (
            <li key={index}>
              {item}
              <button type="button" onClick={() => removeIngredientHandler(index)}>
                ❌
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Directions */}
      <div className="form-group">
        <label>Directions</label>
        <textarea value={directions} onChange={(e) => setDirections(e.target.value)} required />
      </div>

      {/* Submit */}
      <button type="submit" disabled={ingredients.length === 0 || isLoading}>
        {isLoading ? "Saving..." : "Save Recipe"}
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default RecipeForm;