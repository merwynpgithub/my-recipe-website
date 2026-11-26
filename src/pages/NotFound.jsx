import { Link } from "react-router-dom";
import PageMeta from "../components/PageMeta";
import "./CategoryRecipes.css";

function NotFound() {
  return (
    <section className="page-content recipes-page">
      <PageMeta title="Page not found" />
      {/* Tells search engines not to list this page in results */}
      <meta name="robots" content="noindex" />

      <h1>Page not found</h1>

      <p className="page-intro">
        Sorry, we couldn't find that page. It may have moved, or the link may be mistyped.
      </p>

      <Link to="/recipes" className="hero__cta">
        Browse All Recipes
      </Link>
    </section>
  );
}

export default NotFound;
