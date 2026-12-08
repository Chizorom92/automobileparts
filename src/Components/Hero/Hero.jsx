

import { useEffect, useState } from "react";

const heroImages = [
  "/images/parts/brand-store.png",
  "/images/elefante-hero2.png",
  // "/images/carousal 204.jpg",
  "/images/tiger6.jpg",
  "/images/carousal 202.jpg",
  "/images/carousal 301.jpg",
  "/images/rel-tiger-hero.png",
  "/images/oil-packs.jpg",
  "/images/tools-shade.jpeg"
];

export default function Hero({ setPage }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideTransition, setSlideTransition] = useState(true);
  const slides = [...heroImages, heroImages[0]];

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentSlide((slide) => slide + 1);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!slideTransition) {
      const animationFrame = window.requestAnimationFrame(() => {
        setSlideTransition(true);
      });

      return () => window.cancelAnimationFrame(animationFrame);
    }
  }, [slideTransition]);

  return (
    <section className="hero" id="home">
      <div
        className="hero-slides"
        aria-hidden="true"
        onTransitionEnd={() => {
          if (currentSlide === heroImages.length) {
            setSlideTransition(false);
            setCurrentSlide(0);
          }
        }}
        style={{
          transform: `translateX(-${currentSlide * 100}%)`,
          transition: slideTransition ? "transform 700ms ease-in-out" : "none",
        }}
      >
        {slides.map((image, index) => (
          <img className="hero-slide" src={image} alt="" key={index} />
        ))}
      </div>
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-dot"></span>
          RELIABLE MACHINE & MOTOR PARTS
        </div>
         
        <h1>
          Motorcycle Oils & Spare Parts <span>You Can Trust.</span>
        </h1>
         
        <p>
          Your reliable destination for quality machine components,
          motor parts and equipment solutions. We provide the parts
          you need to keep things moving.
        </p>

        <div className="hero-buttons">
          <button type="button" className="btn-primary" onClick={() => setPage("allproducts")}>
            Explore Products <span>↗</span>
          </button>

          <a href="#contact" className="btn-secondary">
            Contact Us
          </a>
        </div>

        <div className="hero-stats">
          <div>
            <h3>Quality</h3>
            <p>Reliable Products</p>
          </div>

          <div>
            <h3>Trusted</h3>
            <p>Customer Service</p>
          </div>

          <div>
            <h3>Reliable</h3>
            <p>Parts Solutions</p>
          </div>
        </div>
      </div>

      <div className="hero-image-label">
        <span className="label-line"></span>
        <span>ENGINEERED FOR PERFORMANCE</span>
      </div>
    </section>

  );
}