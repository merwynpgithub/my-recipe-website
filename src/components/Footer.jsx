import { Link } from "react-router-dom";
import logo from "../assets/lwc-logo.png";
import { SOCIAL_LINKS } from "../data/socialLinks";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__logo">
            <img src={logo} alt="Live with Cleo: Happy food, happy life" />
          </Link>
          <p className="site-footer__blurb">
            Wholesome recipes and simple Holistic World for everyday living.
          </p>
        </div>

        <ul className="site-footer__social" aria-label="Follow Live with Cleo">
          {SOCIAL_LINKS.map(({ name, href, path }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live with Cleo on ${name}`}
                className={`site-footer__social-link site-footer__social-link--${name.toLowerCase()}`}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d={path} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="site-footer__copy">© {year} Live with Cleo. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
