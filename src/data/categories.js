import asianImage from "../assets/asian.png";
import indianImage from "../assets/indian1.png";
import mediterraneanImage from "../assets/Zucchini Shrimp Spaghetti.png";
import northernAmericanImage from "../assets/Flavor-Infused Zesty Turkey.png";

export const CATEGORIES = [
  {
    id: "Asian",
    name: "Asian",
    description: "Bright herbs with a balance of sweet, sour, salty, and heat.",
    to: "/recipes/asian",
    image: asianImage,
    fill: "#ad5b3b",
    labelColor: "#ffffff",
  },
  {
    id: "indian",
    name: "Indian",
    description: "Fragrant spices, slow-simmered dals, and warming curries.",
    to: "/recipes/indian",
    image: indianImage,
    fill: "#e3b84f",
    // White text with the dark outline reads best on a photo
    labelColor: "#ffffff",
  },
  {
    id: "mediterranean",
    name: "Mediterranean",
    description: "Sun-ripened vegetables, olive oil, and simple, generous plates.",
    to: "/recipes/mediterranean",
    // Photo shown inside the slice; `fill` stays as the colour behind it while it loads.
    image: mediterraneanImage,
    fill: "#66703f",
    labelColor: "#ffffff",
  },
  {
    id: "northern-american",
    name: "Northern American",
    description: "Hearty, homegrown comfort from coast to coast.",
    to: "/recipes/northern-american",
    image: northernAmericanImage,
    // Zooms the photo out a little so more of the turkey shows (1 = default).
    imageZoom: 0.85,
    fill: "#e0a77f",
    labelColor: "#ffffff",
  },
];
