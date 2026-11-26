import { Link } from "react-router-dom";
import { recipePath } from "../data/recipes";
import "./RecipeCard.css";

function RecipeCard({ recipe }) {
  const path = recipePath(recipe);

  return (
    <article className={`recipe-card${path ? " recipe-card--clickable" : ""}`}>
      <div className="recipe-image-placeholder">
        {recipe.image ? (
          <img className="recipe-card__photo" src={recipe.image} alt="" loading="lazy" />
        ) : (
          recipe.emoji
        )}
      </div>
      <div className="recipe-card__body">
        <h2>
          {path ? (
            // The link's ::after stretches over the whole card, so any click on it opens the recipe.
            <Link className="recipe-card__link" to={path}>
              {recipe.title}
            </Link>
          ) : (
            recipe.title
          )}
        </h2>
        <p className="recipe-card__excerpt">{recipe.description}</p>
      </div>
    </article>
  );
}

export default RecipeCard;
