import zestyTurkeyImage from "../assets/Flavor-Infused Zesty Turkey.png";
import zucchiniShrimpImage from "../assets/Zucchini Shrimp Spaghetti.png";
import nandosImage from "../assets/nandos.png";
import creamySpinachTroutImage from "../assets/creamy-spinach-trout.png";
import threeCupChickenImage from "../assets/asian.png";

// `category` matches the last part of a category's link, e.g. /recipes/mediterranean.
export const RECIPES = [
  {
    emoji: "🐟",
    title: "Creamy Spinach Trout Fish",
    // Photo shown on the recipe card instead of the emoji.
    image: creamySpinachTroutImage,
    description: "A rich silky spinach cream sauce bursting with savory fish.",
    category: "mediterranean",
    // From https://www.youtube.com/shorts/b6tTJVcDsuY
    videoId: "b6tTJVcDsuY",
    ingredients: [
      "Rainbow trout fish - 500 grams",
      "Onion - 1 large",
      "Green chili - 3",
      "Garlic - 2 pods",
      "Baby spinach - 250 grams",
      "Mushroom - 100 grams",
      "Milk cream - 1 cup",
      "Oil - 2 teaspoons",
      "Paprika - 2 teaspoons",
      "Pepper powder - 2 teaspoons",
      "Cumin powder - 1 teaspoon",
      "Tomato paste - 2 teaspoons",
      "Salt to taste",
    ],
    directions: [
      "Cut the fish into square pieces and season with salt, pepper, and paprika. Heat one teaspoon of oil and sear the trout on both sides until golden, then set it aside.",
      "In a big saucepan, add one teaspoon of oil, then onion, green chilies for a little bit of heat, and garlic, and sauté until golden and fragrant.",
      "Add cumin powder, pepper powder, and tomato paste to create a rich base. Add baby spinach.",
      "In another pan, cook the mushrooms until all the water evaporates so the dish stays creamy.",
      "Now add salt and the cooked mushrooms to the spinach and let it cook for five minutes.",
      "Now pour in one cup of milk cream and add a teaspoon of pepper powder. Then add the seared trout back and let everything simmer gently for ten minutes — Creamy Spinach Trout Fish.",
    ],
    closingNote: "Wow, lovely!",
  },
  {
    emoji: "🍝",
    title: "Zucchini Shrimp Spaghetti",
    // Photo shown on the recipe card instead of the emoji.
    image: zucchiniShrimpImage,
    description: "A perfect balance of shrimp, zucchini and spaghetti in every satisfying bite.",
    category: "mediterranean",
    // From https://www.youtube.com/shorts/UYhxpbgzgG0
    videoId: "UYhxpbgzgG0",
    ingredients: [
      "Spaghetti pasta - 900 grams",
      "Zucchini - 4",
      "Onion - 1 large",
      "Garlic - 2 pods",
      "Green chilies - 2",
      "Olive oil - 2 tsp",
      "Pepper powder - 1 tsp",
      "Salt - 3 tsp",
      "Whole fat milk - 1 cup",
      "Cream cheese - 1 block",
      "Shrimp - 250 grams",
      "Onion powder - 1 tsp",
      "Garlic powder - 1 tsp",
      "Paprika - 1 tsp",
    ],
    directions: [
      "Cut the zucchini, onion, garlic, and chilli. In a pan, add 1 tsp olive oil, then add the onion, chilli, and garlic. Remove from the flame and add to a bowl. In another pan, add 1 tsp olive oil, then add the zucchini, salt, and pepper.",
      "In a blender, add a cup of milk, the zucchini, and the onion mixture, and blend until smooth.",
      "Boil the spaghetti for about eighty percent or until it's firm. Retain the spaghetti water.",
      "In a pan, mix zucchini paste and spaghetti water.",
      "Marinate the shrimp with onion powder, garlic powder, salt, and paprika. In another pan, add oil and fry the shrimp for three minutes on each side. Add the fried shrimp to the zucchini, and this is truly…",
    ],
    closingNote: "Wow, lovely!",
  },
  {
    emoji: "🍗",
    title: "Nandos Grilled Chicken",
    // Photo shown on the recipe card instead of the emoji.
    image: nandosImage,
    description: "Juicy chicken quarters marinated in Nando's sauce, then grilled and basted for a smoky, zesty bite.",
    category: "mediterranean",
    // From https://www.youtube.com/shorts/iIYpLEwBAG8
    videoId: "iIYpLEwBAG8",
    ingredients: [
      {
        heading: "Chicken Marinade",
        items: [
          "4 chicken quarters",
          "14 tbsp Nando's Hot Sauce (or Mild Sauce)",
          "1 tbsp paprika powder",
          "2 tbsp garlic powder",
          "2 tbsp lemon juice",
          "1 tbsp olive oil",
        ],
      },
      {
        heading: "Basting Sauce",
        items: [
          "4 tbsp Nando's Hot Sauce",
          "1 tbsp garlic powder",
          "1 tbsp lemon juice",
          "1 tbsp olive oil",
        ],
      },
    ],
    directions: [
      "Place 4 quarter chicken pieces in a bowl. In a separate bowl, combine 14 tablespoons Nando's Hot or Mild Sauce (I prefer hot), 1 tablespoon paprika powder, 2 tablespoons garlic powder, 2 tablespoons lemon juice, 1 tablespoon olive oil.",
      "Mix well and apply the marinade to the four-quarter chicken. Let it marinate for 12 hours.",
      "Preheat the grill to 350°F (175°C). Place the marinated chicken on the grill and cook for 15 minutes on each side.",
      "Brush the basting sauce over the chicken on each side, made of 4 tablespoons Nando's Hot Sauce, 1 tablespoon garlic powder, 1 tablespoon lemon juice, and 1 tablespoon olive oil. Grill for 10 more minutes on one side. Flip the chicken, brush again, and grill for another 10 minutes.",
      "I'm serving this restaurant-style with my homemade spiced rice, homemade mayonnaise, and homemade spiced vegetables.",
    ],
    closingNote: "Wow, lovely!",
  },
  {
    emoji: "🍗",
    title: "Flavor-Infused Zesty Turkey",
    // Photo shown on the recipe card instead of the emoji.
    image: zestyTurkeyImage,
    description: "Thanksgiving Turkey infused with bright lemon and savoury herbs for a fresh, festive flavour.",
    category: "northern-american",
    // From https://www.youtube.com/watch?v=V1fn1YrSN84 (a regular video, not a Short)
    videoId: "V1fn1YrSN84",
    videoShape: "landscape",
    intro:
      "Living in Canada, we have to make Turkey as an appreciation for Canadian culture. Let's make Flavor-Infused and Zesty Turkey.",
    ingredients: [
      {
        heading: "Turkey Marinade (under the skin)",
        items: [
          "Turkey (whole) - about 8 pounds",
          "Butter - 250 grams",
          "Salt - to taste",
          "Pepper powder - 2 tsp",
          "Paprika powder - 1 tsp",
          "Chili powder - 1 tsp",
          "Garlic powder - 2 tsp",
          "Onion powder - 1 tsp",
          "Fresh rosemary - 2 bunches",
          "Fresh thyme - 2 bunches",
        ],
      },
      {
        heading: "Lemon–Olive Oil Emulsion (poured on top)",
        items: [
          "Lemons - 3 (juiced)",
          "Salt - 1 tsp",
          "Pepper - 1 tsp",
          "Olive oil - 100 ml",
        ],
      },
    ],
    directions: [
      "I start by washing the turkey and patting it dry. Separate the meat from the skin.",
      "250 grams of butter; add salt to taste, 2 teaspoons pepper powder, 2 teaspoons paprika powder, 2 teaspoons chili powder, 3 teaspoons garlic powder, 2 teaspoons onion powder, and a bunch of rosemary and thyme. Mix well and slide it inside the skin.",
      "In another pan, take 3 lemons, juice them, and add a teaspoon of salt and pepper. Use a stick blender and keep adding 100 ml of olive oil until it becomes a well-blended emulsion. Place turkey over foil and pour this over the top of the turkey. Stuff turkey with 1 onion, 1 lemon and a bunch of rosemary and thyme.",
      "Cover with foil and place in oven at 350 degrees Fahrenheit for 1 hour. After an hour, remove the foil and place in the oven at 350 degrees for another 1.5 hours. Remember, each pound of turkey needs 15 minutes of cooking time. Do the math. Enjoy with baked potatoes.",
    ],
    closingNote: "Wow, lovely!",
  },
  {
    emoji: "🍗",
    title: "Three Cup Chicken",
    // Photo shown on the recipe card instead of the emoji.
    image: threeCupChickenImage,
    description: "Taiwanese chicken simmered with ginger, garlic, soy and sesame oil, finished with fresh basil.",
    category: "asian",
    // From https://www.youtube.com/shorts/wchX1mY7avU
    videoId: "wchX1mY7avU",
    intro: "Let's make Taiwanese Food. Here is Three Cup Chicken.",
    ingredients: [
      "750 g chicken breast, cut into bite-sized pieces",
      "1 tsp neutral oil",
      "30 g ginger (about a 2-inch piece), thinly sliced",
      "6 cloves garlic, lightly crushed",
      "1 medium onion, sliced",
      "1 green chili, sliced (adjust to taste)",
      "½ tsp MSG",
      "3 tbsp light soy sauce",
      "1 tbsp dark soy sauce",
      "2 tbsp toasted sesame oil",
      "1 cup water",
      "1 large handful fresh basil leaves (about 20-25 g)",
      "Cooked jasmine rice or short-grain rice, for serving",
    ],
    directions: [
      "Heat the neutral oil in a large pan or wok over medium heat.",
      "Add the ginger, garlic, onion, and green chili. Stir-fry until fragrant.",
      "Add the chicken breast and MSG. Cook, stirring occasionally, until the chicken is lightly golden.",
      "Pour in the light soy sauce, dark soy sauce, toasted sesame oil, and water. Stir well to combine.",
      "Cover and simmer for 10-12 minutes, or until the chicken is fully cooked and the sauce has reduced slightly.",
      "Turn off the heat and add the fresh basil leaves. Toss until the basil wilts.",
      "Serve immediately over steaming hot jasmine rice or short-grain rice.",
    ],
    closingNote: "Wow, lovely!",
  },
];

// "Zucchini Shrimp Spaghetti" -> "zucchini-shrimp-spaghetti"
export function recipeSlug(recipe) {
  return recipe.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Recipes without a category have no page of their own yet.
export function recipePath(recipe) {
  return recipe.category ? `/recipes/${recipe.category}/${recipeSlug(recipe)}` : null;
}
