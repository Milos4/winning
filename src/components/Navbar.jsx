import { useEffect, useRef, useState } from "react";
import logo from "../assets/winnING SOLUTIONA.png";
import serbiaFlag from "../assets/Flag_of_Serbia-64x43.png";
import ukFlag from "../assets/Flag_of_United_Kingdom-64x32.png";
import "./Navbar.css";

const translations = {
  sr: {
    home: "Početna",
    about: "O nama",
    services: "Usluge",
    contact: "Kontakt",
    menu: "Otvori meni",
  },
  en: {
    home: "Home",
    about: "About us",
    services: "Services",
    contact: "Contact",
    menu: "Open menu",
  },
};

function Navbar({ language, setLanguage, page, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const text = translations[language];

  const closeMenu = () => setIsMenuOpen(false);

  const handleNavigation = (event, nextPage) => {
    event.preventDefault();
    closeMenu();
    onNavigate(nextPage);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const difference = currentScrollY - lastScrollY.current;

      if (currentScrollY < 40 || isMenuOpen) {
        setIsVisible(true);
      } else if (difference > 8) {
        setIsVisible(false);
      } else if (difference < -8) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen]);

  return (
    <header className={`site-header ${isVisible ? "is-visible" : "is-hidden"}`}>
      <nav className="navbar" aria-label="Glavna navigacija">
        <a
          className="navbar__brand"
          href="/pocetna"
          onClick={(event) => handleNavigation(event, "home")}
        >
          <img
            src={logo}
            alt="WINNing solutions"
            width="558"
            height="251"
            decoding="async"
          />
        </a>

        <button
          className={`navbar__toggle ${isMenuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={text.menu}
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div
          className={`navbar__content ${isMenuOpen ? "is-open" : ""}`}
          id="main-navigation"
        >
          <div className="navbar__links">
            <a
              className={page === "home" ? "is-active" : ""}
              href="/pocetna"
              aria-current={page === "home" ? "page" : undefined}
              onClick={(event) => handleNavigation(event, "home")}
            >
              {text.home}
            </a>
            <a
              className={page === "about" ? "is-active" : ""}
              href="/o-nama"
              aria-current={page === "about" ? "page" : undefined}
              onClick={(event) => handleNavigation(event, "about")}
            >
              {text.about}
            </a>
            <a
              className={page === "services" ? "is-active" : ""}
              href="/usluge"
              aria-current={page === "services" ? "page" : undefined}
              onClick={(event) => handleNavigation(event, "services")}
            >
              {text.services}
            </a>
            <a
              className={page === "contact" ? "is-active" : ""}
              href="/kontakt"
              aria-current={page === "contact" ? "page" : undefined}
              onClick={(event) => handleNavigation(event, "contact")}
            >
              {text.contact}
            </a>
          </div>

          <div className="navbar__actions">
            <div className="language-switcher" aria-label="Izbor jezika">
              <button
                className={language === "sr" ? "is-active" : ""}
                type="button"
                aria-label="Prebaci jezik na srpski"
                aria-pressed={language === "sr"}
                onClick={() => setLanguage("sr")}
              >
                <img
                  className="language-switcher__flag"
                  src={serbiaFlag}
                  alt=""
                  width="64"
                  height="43"
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                SR
              </button>
              <span className="language-switcher__divider" aria-hidden="true" />
              <button
                className={language === "en" ? "is-active" : ""}
                type="button"
                aria-label="Switch language to English"
                aria-pressed={language === "en"}
                onClick={() => setLanguage("en")}
              >
                <img
                  className="language-switcher__flag"
                  src={ukFlag}
                  alt=""
                  width="64"
                  height="32"
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                />
                EN
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
