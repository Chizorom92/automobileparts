
import { useEffect, useState } from "react";
import "./App.css";
import "./Components/ScrollToTop.css"

import Footer from "./Components/Footer/Footer";
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Products from "./Components/Product/Product";
import ContactCTA from "./Components/ContactCTA/ContactCTA";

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
    <>
      <Navbar page={page} setPage={setPage} />

      <div>{renderPage(page, setPage)}</div>

      <Footer setPage={setPage} />

      {showScrollTop && (
        <button
          className="scroll-to-top"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
        >
          🔝
        </button>
      )}
    </>
  );
}

export default App;
