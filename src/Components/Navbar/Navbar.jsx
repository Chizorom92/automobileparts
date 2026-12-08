import { useState } from "react";

function Navbar({ page, setPage, theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState(page);

  const selectLink = (event, link, nextPage, section) => {
    event.preventDefault();
    setActiveLink(link);
    setMenuOpen(false);
    setPage(nextPage);

    window.requestAnimationFrame(() => {
      if (section) {
        document.getElementById(section)?.scrollIntoView({
          behavior: "smooth",
        });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  };


  return (
    <nav className="navbar">
      {/* LOGO */}
      <a
        href="#home"
        className="logo"
        onClick={(event) => selectLink(event, "home", "home", "home")}
      >
        <img
          className="brand-logo-image"
          src="/images/logo2.jpg"
          alt="jEN Johnson Pecas Limitada, business 863858704, Rel Tiger and Elefante"
          width="100"
          height="100"
        />
      </a>

      {/* NAVIGATION */}
      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a
          href="#home"
          className={activeLink === "home" ? "nav-home" : ""}
          onClick={(event) => selectLink(event, "home", "home", "home")}
        >
          Home
        </a>

        <a
          href="#about"
          className={activeLink === "about" ? "nav-home" : ""}
          onClick={(event) => selectLink(event, "about", "about")}
        >
          About Us
        </a>

        <a
          href="#products"
          className={activeLink === "products" ? "nav-home" : ""}
          onClick={(event) => selectLink(event, "products", "home", "products")}
        >
          Products
        </a>

        <a
          href="#contact"
          className={activeLink === "contact" ? "nav-home" : ""}
          onClick={(event) => selectLink(event, "contact", "home", "contact")}
        >
          Contact Us
        </a>

        {/* GET IN TOUCH BUTTON */}
        <a
          href="https://wa.me/258864737451"
          className="nav-contact-btn"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
        >
          Get In Touch <span>↗</span>
        </a>

        <button
          type="button"
          className="nav-install-btn"
          onClick={() => {
            setMenuOpen(false);
            window.dispatchEvent(new Event("jn-open-install-prompt"));
          }}
        >
          Install App <span aria-hidden="true">↓</span>
        </button>
      </div>

      {/* MOBILE MENU */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {/* THEME TOGGLE */}
      <button
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      >
        {/* <span className="theme-icon">
            {theme === "dark" ? "☀" : "☾"}
          </span> */}
        <span className="theme-label">{theme === "dark" ? "🔆" : "⏾⋆"}</span>
      </button>
    </nav>
  );
}

export default Navbar;