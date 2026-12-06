function AboutPreview({ setPage }) {
  return (
    <section className="about-section" id="about">
      <div className="about-image">
        <img
          src="/images/others/rel-tiger-oi- hero.png"
          alt="Machine parts and automotive components"
        />

        <div className="about-image-badge">
          <span className="badge-icon" aria-hidden="true">
            <svg
              viewBox="0 0 48 48"
              width="1em"
              height="1em"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 5h12v5l-3 4v5.5l8 6.5V42H13V25l8-6.5V14l-3-4V5Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M18 8h12M16 29h16"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M24 31c-1.6 2-3 3.5-3 5a3 3 0 0 0 6 0c0-1.5-1.4-3-3-5Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <div>
            <strong>Engine Oil You Can Depend On</strong>
            <p>Quality. Reliability. Service.</p>
          </div>
        </div>
      </div>

      <div className="about-content">
        <span className="section-tag">WHO WE ARE</span>

        <h2>
          Keeping Machines Moving, <span>One Part at a Time.</span>
        </h2>

        <p>
          We are committed to providing quality machine and motor parts to
          individuals, technicians, businesses and industries that depend on
          reliable equipment.
        </p>

        <p>
          From essential motor components to machine accessories, our goal is to
          help customers find the right parts with dependable service and
          straightforward communication.
        </p>

        <a
          href="#about"
          className="text-link"
          onClick={(event) => {
            event.preventDefault();
            setPage("about");
          }}
        >
          Learn More About Us <span>→</span>
        </a>
      </div>
    </section>
  );
}

export default AboutPreview;
