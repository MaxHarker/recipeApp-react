import "./RecipeList.css";

function RecipeList({ recipes, onDeleteRecipe }) {
  if (recipes.length === 0) {
    return <p>No recipes found.</p>;
  }

  return (
    <div className="recipe-list-wrapper">
      <h2>Recipes</h2>
      <div className="recipe-list-container">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            {/* Display Image if it exists */}
            {recipe.image && (
              <img
                src={recipe.image}
                alt={recipe.name}
                className="recipe-image"
              />
            )}

            <div className="recipe-header">
              <h3>{recipe.name}</h3>
              <button
                className="delete-recipe-button"
                onClick={() => onDeleteRecipe(recipe.id)}
              >
                Delete
              </button>
            </div>

            <strong>Ingredients:</strong>
            <ul className="ingredient-list">
              {recipe.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <strong>Directions:</strong>
            <p>{recipe.directions}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecipeList;