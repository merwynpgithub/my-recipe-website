import PageMeta from "../components/PageMeta";
import { SOCIAL_LINKS } from "../data/socialLinks";
import "./Contact.css";

const EMAIL = "livewithcleo@gmail.com";

function Contact() {
  return (
    <section className="page-content contact-page">
      <PageMeta
        title="Contact"
        description="Get in touch with Live with Cleo by email, or follow along on Facebook, Instagram and YouTube."
      />

      <h1>Contact</h1>

      <p className="page-intro">
        I'd love to hear from you. Send me an email or say hello on social media.
      </p>

      <div className="contact-card">
        <h2>Email</h2>
        <a className="contact-email" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </a>
      </div>

      <div className="contact-card">
        <h2>Follow along</h2>
        <ul className="contact-social" aria-label="Follow Live with Cleo">
          {SOCIAL_LINKS.map(({ name, href, path }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`contact-social__link contact-social__link--${name.toLowerCase()}`}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d={path} />
                </svg>
                <span>{name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Contact;
