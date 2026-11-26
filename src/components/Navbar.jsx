import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/lwc-logo.png";
import "../App.css";

function Navbar({ showHolisticTips = true }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="navbar">
        <Link to="/" className="logo" onClick={closeMenu}>
          <img src={logo} alt="Live with Cleo: Happy food, happy life" />
        </Link>

        <nav className="desktop-nav">
          <NavLink to="/recipes">Recipes</NavLink>
          {showHolisticTips && (
            <NavLink to="/holistic-tips">Holistic World</NavLink>
          )}
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        {!menuOpen && (
          <button
            className="hamburger"
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>
        )}
      </header>

      {menuOpen && (
        <button
          className="drawer-overlay"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}

      <aside className={`mobile-drawer ${menuOpen ? "open" : ""}`}>
        <button
          className="drawer-close"
          type="button"
          aria-label="Close menu"
          onClick={closeMenu}
        >
          &times;
        </button>

        <nav className="mobile-nav">
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
          <NavLink to="/recipes" onClick={closeMenu}>Recipes</NavLink>
          {showHolisticTips && (
            <NavLink to="/holistic-tips" onClick={closeMenu}>
              Holistic World
            </NavLink>
          )}
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        </nav>
      </aside>
    </>
  );
}

export default Navbar;