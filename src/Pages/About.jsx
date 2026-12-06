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
      "We prioritize dependable machine and motor parts that meet our commitment to quality.",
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
            Discover the business, people and values behind our commitment to
            machine and motor parts.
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
            alt="Machine and motor parts warehouse"
          />

          <div className="story-image-caption">
            <span>OUR BUSINESS</span>
            <strong>Quality. Reliability. Service.</strong>
          </div>
        </div>

        <div className="company-story-content">
          <span className="section-tag">WHO WE ARE</span>

          <h2>
            More Than Parts.
            <br />
            <span>A Commitment To Quality.</span>
          </h2>

          <p>
            We are a machine and motor parts business dedicated to supplying
            components and equipment solutions for customers across different
            industries.
          </p>

          <p>
            Our focus is on providing quality-conscious product sourcing,
            dependable customer service and assistance in finding the right
            components for different needs.
          </p>

          <p>
            We believe that good business is built on trust, integrity and
            long-term relationships with customers.
          </p>

          <a
            target="_black"
            non
            onClick={() => setPage("allproducts")}
            className="text-link"
          >
            Explore Our Products <span>↗</span>
          </a>
        </div>
      </section>

      {/* CEO / OWNER PROFILE */}

      <section className="owner-section" id="owner">
        <div className="owner-heading">
          <span className="section-tag">THE PERSON BEHIND THE BUSINESS</span>

          <h2>
            Meet Our <span>CEO & Founder.</span>
          </h2>

          <p>
            Every great business has a person behind its vision. Get to know the
            leadership and commitment driving our business.
          </p>
        </div>

        <div className="owner-profile">
          <div className="owner-photo">
            <img src="/images/dp 2.pn" alt="CEO and founder of the business" />

            <div className="owner-photo-label">
              <span>LEADERSHIP</span>
              <strong>Vision. Experience. Commitment.</strong>
            </div>
          </div>

          <div className="owner-details">
            <span className="owner-position">
              CHIEF EXECUTIVE OFFICER / FOUNDER
            </span>

            <h3> </h3>

            <p className="owner-intro">
              Leading with purpose, driven by quality and committed to building
              lasting business relationships.
            </p>

            <div className="owner-divider"></div>

            <h4>About the Founder</h4>

            <p>
              [Write a short biography about the business owner. Explain how
              they started the business, their experience in the machine and
              motor parts industry, and what motivated them to establish the
              company.]
            </p>

            <p>
              [Explain their professional background, knowledge of the industry,
              approach to customer service and their vision for the future of
              the business.]
            </p>

            <div className="owner-highlights">
              <div>
                <span>01</span>
                <strong>Industry Experience</strong>
              </div>

              <div>
                <span>02</span>
                <strong>Business Leadership</strong>
              </div>

              <div>
                <span>03</span>
                <strong>Commitment To Quality</strong>
              </div>
            </div>

            <a onClick={() => setPage("contact")} className="btn-primary">
              Connect With Us <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}

      <section className="mission-section">
        <div className="mission-card">
          <span className="section-tag">OUR PURPOSE</span>
          <div className="mission-icon">◎</div>

          <h3>Our Mission</h3>

          <p>
            To provide dependable machine and motor parts solutions through
            quality-conscious sourcing, professional service and strong customer
            relationships.
          </p>
        </div>

        <div className="mission-card vision-card">
          <span className="section-tag">OUR DIRECTION</span>
          <div className="mission-icon">↗</div>

          <h3>Our Vision</h3>

          <p>
            To become a trusted and recognized destination for machine and motor
            parts, known for reliability, professionalism and customer
            confidence.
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
          Looking For Reliable
          <span> Machine & Motor Parts?</span>
        </h2>

        <p>
          Talk to our team about your requirements. We are ready to help you
          find the right parts.
        </p>

        <div className="hero-buttons">
          <a onClick={() => setPage("allproducts")} className="btn-primary">
            Explore Products <span>↗</span>
          </a>

          <a href="/contact" className="btn-secondary">
            Contact Us
          </a>
        </div>
      </section>
    </main>
  );
}
