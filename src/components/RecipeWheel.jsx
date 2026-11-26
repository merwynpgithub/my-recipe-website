import { useState } from "react";
import "./RecipeWheel.css";

const RADIUS = 100;
const FULL_TURNS = 5;
const SLICE_STYLES = [
  { fill: "#0f5132", text: "#ffffff" },
  { fill: "#dcebdc", text: "#0f5132" },
  { fill: "#f3e3c3", text: "#0f5132" },
];

function pointOnRim(degrees) {
  const radians = (degrees * Math.PI) / 180;
  const x = RADIUS * Math.sin(radians);
  const y = -RADIUS * Math.cos(radians);
  return `${x.toFixed(3)} ${y.toFixed(3)}`;
}

function slicePath(startAngle, sliceAngle) {
  const largeArc = sliceAngle > 180 ? 1 : 0;
  const start = pointOnRim(startAngle);
  const end = pointOnRim(startAngle + sliceAngle);
  return `M 0 0 L ${start} A ${RADIUS} ${RADIUS} 0 ${largeArc} 1 ${end} Z`;
}

// Puts the shorter line first because labels are read from the rim inwards.
function splitTitle(title) {
  const words = title.split(" ");
  const middle = Math.floor(words.length / 2);
  return [words.slice(0, middle).join(" "), words.slice(middle).join(" ")].filter(Boolean);
}

function RecipeWheel({ recipes, onSelect, onShowAll }) {
  // Starts with the first slice centred under the pointer.
  const [rotation, setRotation] = useState(-180 / recipes.length);
  const [spinning, setSpinning] = useState(false);
  const [landedIndex, setLandedIndex] = useState(null);

  if (recipes.length < 2) {
    return null;
  }

  const sliceAngle = 360 / recipes.length;
  const landedRecipe = spinning || landedIndex === null ? null : recipes[landedIndex];

  const spin = () => {
    const index = Math.floor(Math.random() * recipes.length);
    const sliceCentre = (index + 0.5) * sliceAngle;
    const offsetInSlice = (Math.random() - 0.5) * sliceAngle * 0.7;
    const targetAngle = 360 - sliceCentre + offsetInSlice;
    const turnToTarget = (((targetAngle - rotation) % 360) + 360) % 360;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setLandedIndex(index);

    if (reducedMotion) {
      // The CSS transition is off here, so transitionend would never fire.
      setRotation(rotation + turnToTarget);
      onSelect?.(recipes[index]);
      return;
    }

    onSelect?.(null);
    setRotation(rotation + FULL_TURNS * 360 + turnToTarget);
    setSpinning(true);
  };

  const handleTransitionEnd = (event) => {
    if (event.target === event.currentTarget && event.propertyName === "transform") {
      setSpinning(false);
      onSelect?.(recipes[landedIndex]);
    }
  };

  return (
    <section className="recipe-wheel" aria-labelledby="recipe-wheel-title">
      <div className="recipe-wheel__stage">
        <span className="recipe-wheel__pointer" aria-hidden="true" />

        <svg
          className="recipe-wheel__disc"
          viewBox="-104 -104 208 208"
          style={{ transform: `rotate(${rotation}deg)` }}
          onTransitionEnd={handleTransitionEnd}
          role="img"
          aria-label={`Recipe wheel with ${recipes.map((recipe) => recipe.title).join(", ")}`}
        >
          <circle className="recipe-wheel__rim" r="103" />

          {recipes.map((recipe, index) => {
            const { fill, text } = SLICE_STYLES[index % SLICE_STYLES.length];
            const startAngle = index * sliceAngle;

            return (
              <g key={recipe.title}>
                <path
                  className="recipe-wheel__slice"
                  d={slicePath(startAngle, sliceAngle)}
                  fill={fill}
                />

                <g transform={`rotate(${startAngle + sliceAngle / 2})`}>
                  <text className="recipe-wheel__label" fill={text} y="-76">
                    {splitTitle(recipe.title).map((line, lineIndex) => (
                      <tspan key={line} x="0" dy={lineIndex === 0 ? 0 : 10}>
                        {line}
                      </tspan>
                    ))}
                  </text>
                </g>
              </g>
            );
          })}

          <circle className="recipe-wheel__hub" r="12" />
        </svg>
      </div>

      <div className="recipe-wheel__panel">
        <h2 id="recipe-wheel-title">Can't decide what to cook?</h2>

        <div className="recipe-wheel__result" role="status">
          {spinning && <p>Spinning…</p>}

          {!spinning && !landedRecipe && (
            <p>Spin the wheel and let it choose today's recipe for you.</p>
          )}

          {landedRecipe && (
            <div className="recipe-wheel__pick">
              <h3>{landedRecipe.title}</h3>
              <p>{landedRecipe.description}</p>
            </div>
          )}
        </div>

        <div className="recipe-wheel__actions">
          <button
            className="recipe-wheel__button"
            type="button"
            onClick={spin}
            disabled={spinning}
          >
            {landedRecipe ? "Spin again" : "Spin the wheel"}
          </button>

          <button
            className="recipe-wheel__button recipe-wheel__button--secondary"
            type="button"
            onClick={onShowAll}
            disabled={spinning}
          >
            Show all recipes
          </button>
        </div>
      </div>
    </section>
  );
}

export default RecipeWheel;
