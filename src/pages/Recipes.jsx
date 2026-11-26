import { useState } from "react";
import RecipeCard from "../components/RecipeCard";
import RecipeWheel from "../components/RecipeWheel";
import PageMeta from "../components/PageMeta";
import { RECIPES as recipes } from "../data/recipes";

function Recipes() {
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [showAll, setShowAll] = useState(true);

    // A spin replaces "show all" with just the recipe the wheel lands on.
    const handleSelect = (recipe) => {
      setShowAll(false);
      setSelectedRecipe(recipe);
    };

    return (
      <section className="page-content recipes-page">
        <PageMeta
          title="All Recipes"
          description="Browse wholesome Asian, Indian, Mediterranean and Northern American recipes, each with ingredients, step-by-step directions and a video."
        />

        <h1>Our Recipes</h1>

        <p className="page-intro">
          Explore delicious meals made with love and wholesome ingredients.
        </p>

        <RecipeWheel
          recipes={recipes}
          onSelect={handleSelect}
          onShowAll={() => setShowAll(true)}
        />

        {showAll && (
          <div className="recipe-grid">
            {recipes.map((recipe) => (
              <RecipeCard recipe={recipe} key={recipe.title} />
            ))}
          </div>
        )}

        {!showAll && selectedRecipe && (
          <div className="recipe-spotlight">
            <RecipeCard recipe={selectedRecipe} />
          </div>
        )}
      </section>
    );
  }

  export default Recipes;
