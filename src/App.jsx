import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Recipes from "./pages/Recipes";
import HolisticTips from "./pages/HolisticTips";
import ReligionSpirituality from "./pages/ReligionSpirituality";
import CategoryRecipes from "./pages/CategoryRecipes";
import RecipeDetail from "./pages/RecipeDetail";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

import "./App.css";

const SHOW_HOLISTIC_TIPS = true; // set to false to hide the Holistic-tips routes and navbar links

function App() {
  return (
    <div className="app">
      <Navbar showHolisticTips={SHOW_HOLISTIC_TIPS} />

      <main className="main-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/:category" element={<CategoryRecipes />} />
          <Route path="/recipes/:category/:recipe" element={<RecipeDetail />} />
          {SHOW_HOLISTIC_TIPS && (
            <>
              <Route path="/holistic-tips" element={<HolisticTips />} />
              <Route
                path="/holistic-tips/religion-and-spirituality"
                element={<ReligionSpirituality />}
              />
            </>
          )}
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;