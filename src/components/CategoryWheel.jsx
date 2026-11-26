import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { CATEGORIES } from "../data/categories";
import "./CategoryWheel.css";

// All geometry is in SVG units. The viewBox runs from -VIEW_HALF to VIEW_HALF.
const VIEW_HALF = 280;
const SECTOR_ANGLE = 360 / CATEGORIES.length;

const REST = { radius: 190, offset: 0 };
const EMPHASISED = { radius: 204, offset: 10 };
const SELECTED = { radius: 250, offset: 24 };
const DIMMED = { radius: 178, offset: 8 };

const LABEL_DISTANCE = 0.63;
const LINE_HEIGHT_EM = 1.1;
const CARD_DISTANCE = 174;

const DEGREES_PER_MS = 360 / 30000;
const SPEED_EASE_MS = 300;
const MAX_FRAME_MS = 50;

const SPRING = { stiffness: 170, damping: 19, mass: 1 };

function pointAt(degrees, distance) {
  const radians = (degrees * Math.PI) / 180;
  return { x: distance * Math.sin(radians), y: -distance * Math.cos(radians) };
}

// The wedge is redrawn from its apex, so it stays a true pie shape at any size.
function wedgePath(heading, radius, offset) {
  const apex = pointAt(heading, offset);
  const start = pointAt(heading - SECTOR_ANGLE / 2, radius);
  const end = pointAt(heading + SECTOR_ANGLE / 2, radius);
  const startX = (apex.x + start.x).toFixed(2);
  const startY = (apex.y + start.y).toFixed(2);
  const endX = (apex.x + end.x).toFixed(2);
  const endY = (apex.y + end.y).toFixed(2);

  return `M ${apex.x.toFixed(2)} ${apex.y.toFixed(2)} L ${startX} ${startY} A ${radius} ${radius} 0 0 1 ${endX} ${endY} Z`;
}

function sectorShape({ isSelected, hasSelection, isEmphasised }) {
  if (isSelected) return SELECTED;
  if (hasSelection) return DIMMED;
  return isEmphasised ? EMPHASISED : REST;
}

function Sector({
  category,
  centre,
  wheelAngle,
  isSelected,
  hasSelection,
  isFocused,
  reducedMotion,
  pathRef,
  onToggle,
  onFocusChange,
}) {
  const [isHovered, setIsHovered] = useState(false);
  const shape = sectorShape({
    isSelected,
    hasSelection,
    isEmphasised: isHovered || isFocused,
  });

  const radius = useSpring(shape.radius, SPRING);
  const offset = useSpring(shape.offset, SPRING);

  useEffect(() => {
    if (reducedMotion) {
      radius.jump(shape.radius);
      offset.jump(shape.offset);
    } else {
      radius.set(shape.radius);
      offset.set(shape.offset);
    }
  }, [radius, offset, shape, reducedMotion]);

  const path = useTransform([wheelAngle, radius, offset], ([angle, r, o]) =>
    wedgePath(angle + centre, r, o),
  );
  const labelX = useTransform(
    [wheelAngle, radius, offset],
    ([angle, r, o]) => pointAt(angle + centre, o + r * LABEL_DISTANCE).x,
  );
  const labelY = useTransform(
    [wheelAngle, radius, offset],
    ([angle, r, o]) => pointAt(angle + centre, o + r * LABEL_DISTANCE).y,
  );

  const labelLines = category.name.split(" ");

  // Photo slices: an upright photo that follows the slice and is clipped to its shape.
  // It is centred on the middle of the slice and sized to cover it at any angle.
  // `imageZoom` below 1 zooms the photo out to show more of it; at some angles the
  // slice colour may then show at the outer corners.
  const clipId = `category-wheel-clip-${useId().replace(/:/g, "")}`;
  const imageScale = 1.5 * (category.imageZoom ?? 1);
  const imageSize = useTransform(radius, (r) => r * imageScale);
  const imageX = useTransform(
    [wheelAngle, radius, offset],
    ([angle, r, o]) => pointAt(angle + centre, o + r * 0.55).x - (r * imageScale) / 2,
  );
  const imageY = useTransform(
    [wheelAngle, radius, offset],
    ([angle, r, o]) => pointAt(angle + centre, o + r * 0.55).y - (r * imageScale) / 2,
  );
  const sliceOpacity = hasSelection && !isSelected ? 0.9 : 1;

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle(category);
    }
  };

  return (
    <>
      {category.image && (
        <>
          <clipPath id={clipId}>
            <motion.path d={path} />
          </clipPath>

          <motion.path d={path} fill={category.fill} aria-hidden="true" pointerEvents="none" />

          <motion.image
            className={`category-wheel__photo${isHovered ? " category-wheel__photo--hover" : ""}`}
            href={category.image}
            attrX={imageX}
            attrY={imageY}
            width={imageSize}
            height={imageSize}
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#${clipId})`}
            aria-hidden="true"
            animate={{ opacity: sliceOpacity }}
            transition={{ duration: reducedMotion ? 0 : 0.3 }}
          />
        </>
      )}

      <motion.path
        ref={pathRef}
        className="category-wheel__sector"
        d={path}
        // Photo slices keep a see-through fill so the photo shows but clicks still land here.
        fill={category.image ? "transparent" : category.fill}
        role="button"
        tabIndex={0}
        aria-label={`${category.name} recipes`}
        aria-expanded={isSelected}
        animate={{ opacity: sliceOpacity }}
        transition={{ duration: reducedMotion ? 0 : 0.3 }}
        onClick={() => onToggle(category)}
        onKeyDown={handleKeyDown}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onFocus={(event) => {
          if (event.target.matches(":focus-visible")) onFocusChange(category.id);
        }}
        onBlur={() => onFocusChange(null)}
      />

      <motion.text
        className={`category-wheel__label${isSelected ? " category-wheel__label--selected" : ""}${
          category.image ? " category-wheel__label--on-photo" : ""
        }`}
        attrY={labelY}
        fill={category.labelColor}
        aria-hidden="true"
      >
        {labelLines.map((line, index) => (
          <motion.tspan
            key={line}
            attrX={labelX}
            dy={`${index === 0 ? (1 - labelLines.length) * LINE_HEIGHT_EM / 2 : LINE_HEIGHT_EM}em`}
          >
            {line}
          </motion.tspan>
        ))}
      </motion.text>
    </>
  );
}

function CategoryWheel() {
  const reducedMotion = useReducedMotion();
  const wheelAngle = useMotionValue(0);
  const speed = useRef(DEGREES_PER_MS);
  const sectorNodes = useRef({});
  const cardRef = useRef(null);

  const [selection, setSelection] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const [focusedId, setFocusedId] = useState(null);

  const selected = CATEGORIES.find((category) => category.id === selection?.id);
  const isPaused = isHovered || focusedId !== null;

  // Adding to the angle each frame means pausing never makes the wheel jump.
  useAnimationFrame((_, delta) => {
    if (reducedMotion || selected) {
      speed.current = 0;
      return;
    }

    const frame = Math.min(delta, MAX_FRAME_MS);
    const targetSpeed = isPaused ? 0 : DEGREES_PER_MS;

    speed.current += (targetSpeed - speed.current) * Math.min(1, frame / SPEED_EASE_MS);
    wheelAngle.set((wheelAngle.get() + speed.current * frame) % 360);
  });

  useEffect(() => {
    if (selection) {
      cardRef.current?.focus({ preventScroll: true });
      // Bring the button into view if the wheel is only partly on screen.
      cardRef.current?.scrollIntoView({
        block: "nearest",
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  }, [selection, reducedMotion]);

  const closeSector = () => {
    sectorNodes.current[selection?.id]?.focus({ preventScroll: true });
    setSelection(null);
  };

  const toggleSector = (category) => {
    if (category.id === selection?.id) {
      closeSector();
      return;
    }

    const index = CATEGORIES.indexOf(category);
    const heading = wheelAngle.get() + (index + 0.5) * SECTOR_ANGLE;
    setSelection({ id: category.id, heading });
  };

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && selection) {
      closeSector();
    }
  };

  const cardCentre = selection && pointAt(selection.heading, CARD_DISTANCE);
  const cardPercent = (value) => 50 + (value / (VIEW_HALF * 2)) * 100;
  const cardTransition = { duration: reducedMotion ? 0 : 0.25 };

  return (
    <section className="category-wheel" aria-labelledby="category-wheel-title">
      <h2 id="category-wheel-title">What are you in the mood for?</h2>

      <div className="category-wheel__stage" onKeyDown={handleKeyDown}>
        <svg
          className="category-wheel__svg"
          viewBox={`${-VIEW_HALF} ${-VIEW_HALF} ${VIEW_HALF * 2} ${VIEW_HALF * 2}`}
          role="group"
          aria-label="Recipe categories"
        >
          <circle className="category-wheel__plate" r={REST.radius + 14} />

          <motion.g
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
          >
            {CATEGORIES.map((category, index) => (
              <Sector
                key={category.id}
                category={category}
                centre={(index + 0.5) * SECTOR_ANGLE}
                wheelAngle={wheelAngle}
                isSelected={category.id === selection?.id}
                hasSelection={Boolean(selection)}
                isFocused={category.id === focusedId}
                reducedMotion={reducedMotion}
                pathRef={(node) => {
                  sectorNodes.current[category.id] = node;
                }}
                onToggle={toggleSector}
                onFocusChange={setFocusedId}
              />
            ))}

            <g className="category-wheel__hub" aria-hidden="true">
              <circle r="34" />
              <path d="M -13 13 C -15 -6 -2 -14 14 -14 C 15 2 7 15 -8 11 M -13 13 L 4 -3" />
            </g>
          </motion.g>
        </svg>

        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.id}
              className="category-wheel__card-anchor"
              style={{
                "--card-x": `${cardPercent(cardCentre.x)}%`,
                "--card-y": `${cardPercent(cardCentre.y)}%`,
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={cardTransition}
            >
              <motion.div
                ref={cardRef}
                className="category-wheel__card"
                role="group"
                aria-label={selected.name}
                tabIndex={-1}
                initial={{ scale: 0.92 }}
                animate={{ scale: 1 }}
                transition={cardTransition}
              >
                <Link
                  className="category-wheel__link"
                  to={selected.to}
                  aria-label={`Explore ${selected.name} recipes`}
                >
                  Explore Recipes
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

export default CategoryWheel;
