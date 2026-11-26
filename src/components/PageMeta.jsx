const SITE_NAME = "Live with Cleo";
const DEFAULT_DESCRIPTION =
  "Wholesome, easy recipes from around the world, with step-by-step videos and simple Holistic World for a healthier, happier life.";

// Sets the browser tab title and the search-result description for a page.
// React 19 moves <title> and <meta> into <head> by itself, and the build-time
// pre-render (scripts/prerender.js) writes them into each page's HTML file.
function PageMeta({ title, description }) {
  return (
    <>
      <title>{title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Wholesome Recipes & Holistic World`}</title>
      <meta name="description" content={description || DEFAULT_DESCRIPTION} />
    </>
  );
}

export default PageMeta;
