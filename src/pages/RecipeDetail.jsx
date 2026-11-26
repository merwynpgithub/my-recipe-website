import { Link, useParams } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import { CATEGORIES } from "../data/categories";
import { RECIPES, recipeSlug } from "../data/recipes";
import "./CategoryRecipes.css";
import "./RecipeDetail.css";

function IngredientList({ items }) {
  return (
    <ul className="recipe-detail__ingredients">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function RecipeDetail() {
  const { category: categorySlug, recipe: slug } = useParams();
  const category = CATEGORIES.find((item) => item.to === `/recipes/${categorySlug}`);
  const recipe = RECIPES.find(
    (item) => item.category === categorySlug && recipeSlug(item) === slug
  );

  const backLink = category ? (
    <Link className="category-recipes__back" to={category.to}>
      ← {category.name} recipes
    </Link>
  ) : (
    <Link className="category-recipes__back" to="/recipes">
      ← All recipes
    </Link>
  );

  if (!recipe) {
    return (
      <section className="page-content recipes-page">
        <PageMeta title="Recipe not found" />
        {backLink}
        <h1>Recipe not found</h1>
        <p className="page-intro">We couldn't find that recipe.</p>
      </section>
    );
  }

  const hasFullRecipe = recipe.ingredients?.length > 0 || recipe.directions?.length > 0;

  return (
    <section className="page-content recipes-page recipe-detail">
      <PageMeta title={recipe.title} description={recipe.description} />
      {backLink}

      <h1 className="recipe-detail__title">{recipe.title}</h1>

      {recipe.videoId ? (
        <div
          className={`recipe-detail__video${
            recipe.videoShape === "landscape" ? " recipe-detail__video--landscape" : ""
          }`}
        >
          <iframe
            src={`https://www.youtube.com/embed/${recipe.videoId}`}
            title={`How to make ${recipe.title} (YouTube video)`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="recipe-image-placeholder recipe-detail__image">{recipe.emoji}</div>
      )}

      <p className="page-intro">{recipe.description}</p>
      {recipe.intro && <p className="page-intro recipe-detail__intro">{recipe.intro}</p>}

      <div className="recipe-detail__recipe">
        {hasFullRecipe ? (
          <>
            {recipe.ingredients?.length > 0 && (
              <>
                <h2>Ingredients</h2>
                {/* Ingredients are either a plain list or groups that each have a heading */}
                {typeof recipe.ingredients[0] === "string" ? (
                  <IngredientList items={recipe.ingredients} />
                ) : (
                  recipe.ingredients.map((group) => (
                    <div className="recipe-detail__ingredient-group" key={group.heading}>
                      <h3>{group.heading}</h3>
                      <IngredientList items={group.items} />
                    </div>
                  ))
                )}
              </>
            )}

            {recipe.directions?.length > 0 && (
              <>
                <h2>Directions</h2>
                <ol className="recipe-detail__directions">
                  {recipe.directions.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </>
            )}

            {recipe.closingNote && (
              <p className="recipe-detail__closing">{recipe.closingNote}</p>
            )}
          </>
        ) : (
          <p>The full recipe with ingredients and steps is coming soon.</p>
        )}
      </div>
    </section>
  );
}

export default RecipeDetail;
