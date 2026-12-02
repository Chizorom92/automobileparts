const reasons = [
  {
    icon: "◆",
    title: "Genuine Parts Focus",
    description:
      "We prioritize quality components and help customers make informed choices when sourcing machine and motor parts.",
  },
  {
    icon: "⚙",
    title: "Expert Assistance",
    description:
      "Get assistance identifying suitable components for your machines, motors and equipment.",
  },
  {
    icon: "↗",
    title: "Reliable Service",
    description:
      "We value transparency, responsive communication and a dependable customer experience.",
  },
];

function QualityBadge() {
  return (
    <div className="quality-seal">
      <div className="quality-seal-inner">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="quality-check"
        >
          <path
            d="M5 12.5L9.5 17L19 7"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="why-section" id="why-us">
      <div className="why-heading">
        <span className="section-tag">
          THE JOHNPRO STANDARD
        </span>

        <h2>
          Quality You Can Trust.
          <br />
          <span>Service You Can Rely On.</span>
        </h2>

        <p>
          We believe that sourcing machine and motor parts should be
          straightforward, dependable and backed by a commitment to quality.
        </p>
      </div>

      <div className="trust-layout">
        {/* PREMIUM QUALITY PANEL */}

        <div className="quality-panel">
          <div className="quality-panel-top">
            <QualityBadge />

            <div className="quality-label">
              <span className="quality-label-dot"></span>
              OUR QUALITY COMMITMENT
            </div>
          </div>

          <h3>
            Quality is at the
            <span> heart of what we do.</span>
          </h3>

          <p>
            We are committed to sourcing and supplying dependable
            machine and motor parts, helping our customers make
            confident purchasing decisions.
          </p>

          <div className="quality-features">
            <div className="quality-feature">
              <span className="feature-check">✓</span>
              <span>Quality-conscious sourcing</span>
            </div>

            <div className="quality-feature">
              <span className="feature-check">✓</span>
              <span>Product-focused assistance</span>
            </div>

            <div className="quality-feature">
              <span className="feature-check">✓</span>
              <span>Customer-first service</span>
            </div>
          </div>

          {/* <a type="button" className="quality-link" onClick={() => setPage("allproducts")}>
            Explore Our Products <span>↗</span>
          </a> */}
        </div>

        {/* TRUST CARDS */}

        <div className="trust-cards">
          {reasons.map((reason, index) => (
            <article className="trust-card" key={reason.title}>
              <div className="trust-card-top">
                <div className="trust-icon">
                  {reason.icon}
                </div>

                <span className="trust-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{reason.title}</h3>

              <p>{reason.description}</p>
            </article>
          ))}
        </div>
      </div>

      {/* TRUST STRIP */}

      <div className="trust-strip">
        <div className="trust-strip-item">
          <span className="trust-strip-icon">✓</span>

          <div>
            <strong>Quality Focused</strong>
            <p>Committed to dependable products</p>
          </div>
        </div>

        <div className="trust-strip-item">
          <span className="trust-strip-icon">⚙</span>

          <div>
            <strong>Industry Driven</strong>
            <p>Parts for machines and motors</p>
          </div>
        </div>

        <div className="trust-strip-item">
          <span className="trust-strip-icon">↗</span>

          <div>
            <strong>Customer Support</strong>
            <p>Direct and responsive communication</p>
          </div>
        </div>
      </div>
    </section>
  );
}