import "./About.css";
import { useEffect, useState } from "react";

// Images for About hero carousel
const aboutHeroImages = [
  "/images/carousal 201.jpg",
  "/images/oil-packs.jpg",
  "/images/tiger6.jpg",
  "/images/elefante-hero.png",
];

const companyValues = [
  {
    icon: "◈",
    title: "Integrity",
    description:
      "We believe in honest business practices, transparency and building lasting relationships with our customers.",
  },
  {
    icon: "✓",
    title: "Quality",
    description:
      "We focus on motorcycle oils and spare parts selected to serve our customers' needs.",
  },
  {
    icon: "⚙",
    title: "Professionalism",
    description:
      "We approach every customer and business relationship with dedication and professionalism.",
  },
  {
    icon: "↗",
    title: "Customer Satisfaction",
    description:
      "Our goal is to understand customer needs and provide helpful, reliable service.",
  },
];

export default function About({ setPage }) {
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [heroSlideTransition, setHeroSlideTransition] = useState(true);
  const heroSlides = [...aboutHeroImages, aboutHeroImages[0]];

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentHeroSlide((currentSlide) => currentSlide + 1);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    if (!heroSlideTransition) {
      const animationFrame = window.requestAnimationFrame(() => {
        setHeroSlideTransition(true);
      });

      return () => window.cancelAnimationFrame(animationFrame);
    }
  }, [heroSlideTransition]);

  return (
    <main className="about-page">
      {/* ABOUT HERO */}

      <section className="about-hero">
        <div
          className="about-hero-slides"
          aria-hidden="true"
          onTransitionEnd={() => {
            if (currentHeroSlide === aboutHeroImages.length) {
              setHeroSlideTransition(false);
              setCurrentHeroSlide(0);
            }
          }}
          style={{
            transform: `translateX(-${currentHeroSlide * 100}%)`,
            transition: heroSlideTransition
              ? "transform 700ms ease-in-out"
              : "none",
          }}
        >
          {heroSlides.map((image, index) => (
            <img className="about-hero-slide" src={image} alt="" key={index} />
          ))}
        </div>
        <div className="about-hero-overlay"></div>

        <div className="about-hero-content">
          <span className="section-tag">GET TO KNOW US</span>

          <h1>
            Driven By Quality.
            <br />
            <span>Built On Trust.</span>
          </h1>

          <p>
            Get to know our motorcycle oil and spare parts business, proudly
            serving customers in Nampula, Mozambique.
          </p>

          <a href="#company-story" className="btn-primary">
            Discover Our Story <span>↗</span>
          </a>
        </div>
      </section>

      {/* COMPANY STORY */}

      <section className="company-story" id="company-story">
        <div className="company-story-image">
          <img
            src="/images/store.jpg"
            alt="JN Johnson Pecas Limitada motorcycle products and spare parts"
          />

          <div className="story-image-caption">
            <span>BASED IN NAMPULA, MOZAMBIQUE</span>
            <strong>Your partner in motorcycle oils and spare parts.</strong>
          </div>
        </div>

        <div className="company-story-content">
          <span className="section-tag">WHO WE ARE</span>

          <h2>
            Motorcycle Products.
            <br />
            <span>Two Brands. One Commitment.</span>
          </h2>

          <p>
            jEN Johnson Pecas Limitada is a motorcycle products and spare parts
            business based in Nampula, Mozambique. We bring together two
            dedicated brands to help customers find motorcycle oils and
            essential parts in one place.
          </p>

          <p>
            Rel Tiger is our motorcycle engine oil brand, available in 1L, 2L,
            3L, 4L and 5L sizes. Elefante offers a wide range of motorcycle parts
            and accessories for everyday maintenance and replacement needs.
          </p>

          <p>
            We are committed to providing customers access to these products
            while building lasting relationships through reliable service.
          </p>

          <button
            type="button"
            onClick={() => setPage("allproducts")}
            className="text-link"
          >
            Explore Our Products <span>↗</span>
          </button>
        </div>
      </section>

      {/* OUR BRANDS */}

      <section className="brands-section" id="brands">
        <div className="brands-heading">
          <span className="section-tag">OUR PRODUCTS & BRANDS</span>
          <h2>
            Meet <span>Rel Tiger & Elefante.</span>
          </h2>
          <p>
            jEN Johnson Pecas Limitada brings together motorcycle engine oils
            and essential spare parts to support riders and repair needs.
          </p>
        </div>

        <div className="brands-grid">
          <article className="brand-card">
            <div className="brand-card-heading">
              <span className="brand-label">MOTORCYCLE ENGINE OIL</span>
              <h3>Rel Tiger</h3>
            </div>
            <p>
              Rel Tiger motorcycle engine oil comes in a range of sizes to suit
              different customer needs, from a handy 1L container to larger
              5L containers.
            </p>

            <div className="oil-image-grid">
              <figure className="product-image-card">
                <img
                  src="/images/tiger1.jpeg"
                  alt="Rel Tiger 1 litre motorcycle oil container"
                  loading="lazy"
                />
                <figcaption>1L container</figcaption>
              </figure>
              <figure className="product-image-card">
                <img
                  src="/images/tiger3.jpeg"
                  alt="Rel Tiger 1 litre motorcycle oil container"
                  loading="lazy"
                />
                <figcaption>1L container</figcaption>
              </figure>

              <figure className="product-image-card">
                <img
                  src="/images/tiger2.jpeg"
                  alt="Rel Tiger 1 litre motorcycle oil container"
                  loading="lazy"
                />
                <figcaption>1L container</figcaption>
              </figure>

              <figure className="product-image-card">
                <img
                  src="/images/tiger4.jpeg"
                  alt="Rel Tiger 1 litre motorcycle oil container"
                  loading="lazy"
                />
                <figcaption>1L container</figcaption>
              </figure>

              <figure className="product-image-card">
                <img
                  src="/images/tiger6.jpg"
                  alt="Rel Tiger 5 litre motorcycle oil container"
                  loading="lazy"
                />
                <figcaption>5L container</figcaption>
              </figure>

              <figure className="product-image-card">
                <img
                  src="/images/oil-packs.jpg"
                  alt="Rel Tiger Oil Pack"
                  loading="lazy"
                />
                <figcaption>1L container</figcaption>
              </figure>
            </div>

            <div className="oil-capacities" aria-label="Available oil sizes">
              {["1L", "2L", "3L", "4L", "5L"].map((size) => (
                <span key={size}>{size}</span>
              ))}
            </div>
          </article>

          {/* MOTORCYCLE PARTS */}

          <article className="brand-card">
            <div className="brand-card-heading">
              <span className="brand-label">MOTORCYCLE SPARE PARTS</span>
              <h3>Elefante</h3>
            </div>
            <p>
              Elefante offers motorcycle parts and accessories including motorcycle tyres, seats,
              handlebars, fuel tanks, tank covers, exhausts, shock absorbers,
              engine components and more.
            </p>

            <div className="parts-image-grid">
              <figure className="product-image-card">
                <img
                  src="/images/parts2/blue%20seat.png"
                  alt="Elefante motorcycle seat"
                  loading="lazy"
                />
                <figcaption>Seats</figcaption>
              </figure>
              <figure className="product-image-card">
                <img
                  src="/images/bike-tyre2.jpg"
                  alt="Motorcycle handlebar"
                  loading="lazy"
                />
                <figcaption>Bike Tyre</figcaption>
              </figure>
              <figure className="product-image-card">
                <img
                  src="/images/others/blue-tank.png"
                  alt="Blue motorcycle fuel tank"
                  loading="lazy"
                />
                <figcaption>Fuel tanks</figcaption>
              </figure>
              <figure className="product-image-card">
                <img
                  src="/images/parts/ele-tyres.png"
                  alt="Elefante motorcycle tyre"
                  loading="lazy"
                />
                <figcaption>Bike Tyre</figcaption>
              </figure>`
              `
              <figure className="product-image-card">
                <img
                  src="/images/tyre_view.png"
                  alt=""bike tyre
                  loading="lazy"
                />
                <figcaption>Bike Tyre</figcaption>
              </figure>
            </div>

            <button
              type="button"
              onClick={() => setPage("allproducts")}
              className="text-link"
            >
              Browse Our Products <span>↗</span>
            </button>
          </article>
        </div>
      </section>

      {/* MISSION AND VISION */}

      <section className="mission-section">
        <div className="mission-card">
          <span className="section-tag">OUR PURPOSE</span>
          <div className="mission-icon">◎</div>

          <h3>Our Mission</h3>

          <p>
            To provide customers with access to motorcycle oils and spare parts
            while building lasting relationships through quality products and
            reliable service.
          </p>
        </div>

        <div className="mission-card vision-card">
          <span className="section-tag">OUR DIRECTION</span>
          <div className="mission-icon">↗</div>

          <h3>Our Vision</h3>

          <p>
            To be a trusted partner for motorcycle oils and spare parts in
            Nampula and beyond, known for dependable products and service.
          </p>
        </div>
      </section>

      {/* CORE VALUES */}

      <section className="values-section">
        <div className="values-heading">
          <span className="section-tag">WHAT GUIDES US</span>

          <h2>
            The Values Behind <span>Our Business.</span>
          </h2>

          <p>
            Our values shape how we work, serve customers and build
            relationships.
          </p>
        </div>

        <div className="values-grid">
          {companyValues.map((value, index) => (
            <article className="value-card" key={value.title}>
              <div className="value-card-top">
                <span className="value-icon">{value.icon}</span>
                <span className="value-number">0{index + 1}</span>
              </div>

              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT CTA */}

      <section className="about-bottom-cta">
        <span className="section-tag">LET'S WORK TOGETHER</span>

        <h2>
          Looking For Motorcycle
          <span> Oils & Spare Parts?</span>
        </h2>

        <p>
          JN Johnson Pecas Limitada is your partner in motorcycle oils and
          spare parts. Visit us in Nampula, Mozambique.
        </p>

        <div className="hero-buttons">
          <a onClick={() => setPage("allproducts")} className="btn-primary">
            Explore Products <span>↗</span>
          </a>

          <a onClick={() => setPage('contact')} className="btn-secondary">
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
