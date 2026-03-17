import "./App.css";
import { useEffect, useState, useCallback } from "react";
import RecipeForm from "./assets/components/RecipeForm";
import RecipeList from "./assets/components/RecipeList";
import useHttp from "./assets/hooks/useHttp";

function App() {
  const [recipes, setRecipes] = useState([]);
  const { isLoading, error, sendRequest: fetchRecipesRequest } = useHttp();

  const deleteRecipeHandler = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this recipe?");
    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `https://recipe-app-2698d-default-rtdb.firebaseio.com/recipes/${id}.json`,
        {
          method: "DELETE",
        }
      );
      if (!response.ok) throw new Error("Failed to delete recipe");

      // Refetch or update state
      setRecipes((prevRecipes) => prevRecipes.filter((r) => r.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const fetchRecipes = useCallback(() => {
    const transformData = (data) => {
      const loadedRecipes = [];
      for (const key in data) {
        loadedRecipes.push({ id: key, ...data[key] });
      }
      setRecipes(loadedRecipes);
    };

    fetchRecipesRequest(
      { url: "https://recipe-app-2698d-default-rtdb.firebaseio.com/recipes.json" },
      transformData
    );
  }, [fetchRecipesRequest]);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  return (
    <div className="app-container">
      <h1>Recipe App</h1>
      <RecipeForm onAddRecipe={fetchRecipes} />
      {isLoading && <p>Loading recipes...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      <RecipeList recipes={recipes} onDeleteRecipe={deleteRecipeHandler} />
    </div>
  );
}

export default App;