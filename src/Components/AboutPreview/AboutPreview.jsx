
 function AboutPreview({setPage}) {
  return (
    <section className="about-section" id="about">
      <div className="about-image">
        <img
          src="/images/parts.jpg"
          alt="Machine parts and automotive components"
        />

        <div className="about-image-badge">
          <span className="badge-icon">⚙</span>
          <div>
            <strong>Parts You Can Depend On</strong>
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
          We are committed to providing quality machine and motor parts
          to individuals, technicians, businesses and industries that
          depend on reliable equipment.
        </p>

        <p>
          From essential motor components to machine accessories, our
          goal is to help customers find the right parts with dependable
          service and straightforward communication.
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