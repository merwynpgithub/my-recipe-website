import { Link, useParams } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import RecipeCard from "../components/RecipeCard";
import { CATEGORIES } from "../data/categories";
import { RECIPES } from "../data/recipes";
import "./CategoryRecipes.css";

function CategoryRecipes() {
  const { category: slug } = useParams();
  const category = CATEGORIES.find((item) => item.to === `/recipes/${slug}`);
  const recipes = RECIPES.filter((recipe) => recipe.category === slug);

  return (
    <section className="page-content recipes-page">
      <PageMeta
        title={category ? `${category.name} Recipes` : "Category not found"}
        description={category && `${category.name} recipes: ${category.description}`}
      />

      <Link className="category-recipes__back" to="/recipes">
        ← All recipes
      </Link>

      <h1>{category ? `${category.name} Recipes` : "Recipes"}</h1>

      <p className="page-intro">
        {category ? category.description : "We couldn't find that category."}
      </p>

      {recipes.length > 0 ? (
        <div className="recipe-grid">
          {recipes.map((recipe) => (
            <RecipeCard recipe={recipe} key={recipe.title} />
          ))}
        </div>
      ) : (
        category && <p>New recipes for this category are coming soon.</p>
      )}
    </section>
  );
}

export default CategoryRecipes;
