
import { useEffect, useState } from "react";
import "./App.css";
import "./Components/ScrollToTop.css";

import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Products from "./Components/Product/Product";
import ContactCTA from "./Components/ContactCTA/ContactCTA";
import InstallPrompt from "./Components/InstallPrompt/InstallPrompt";

const renderPage = (page, setPage) => {
  switch (page) {
    case "home":
      return <Home setPage={setPage} />;

    case "about":
      return <About setPage={setPage} />;

    case "allproducts":
      return <Products setPage={setPage} />;

    case "contact":
      return <ContactCTA setPage={setPage} />;

    default:
      return <Home setPage={setPage} />;
  }
};

function App() {
  const [page, setPage] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Load saved theme or default to dark mode
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  // Save selected theme
  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Toggle between dark and light mode
  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  };

  // Scroll to top whenever the page changes
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [page]);

  // Detect scrolling
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 1800);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className={`app ${theme}-theme`}>
      <Navbar
        page={page}
        setPage={setPage}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main>
        {renderPage(page, setPage)}
      </main>

      <Footer setPage={setPage} />
      <InstallPrompt />

      {showScrollTop && (
        <button
          className="scroll-to-top"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default App;