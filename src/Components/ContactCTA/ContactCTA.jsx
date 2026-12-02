export default function ContactCTA() {
  const whatsappNumber = "2348028682900";

  return (
    <section className="contact-cta" id="contact">
      <div className="cta-content">
        <span className="section-tag">NEED A PART?</span>

        <h2>
          Let's Help You Find <span>What You Need.</span>
        </h2>

        <p>
          Looking for a specific machine part or motor component?
          Reach out to us today. We are ready to assist you.
        </p>

        <div className="cta-buttons">
          <a
            href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
              "Hello, I would like to enquire about your machine and motor parts."
            )}`}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Chat on WhatsApp ↗
          </a>

          <a href="tel:+2348028682900" className="btn-secondary">
            Call Us
          </a>
        </div>
      </div>
    </section>
  );
}