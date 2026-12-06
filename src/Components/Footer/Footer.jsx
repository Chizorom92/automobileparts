export default function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="logo">
            <img
              className="brand-logo-image"
              src="/images/logo2.jpg"
              alt="jEN Johnson Pecas Limitada, business 863858704, Rel Tiger and Elefante"
              width="100"
              height="100"
            />
          </a>

          <p>
            Your trusted destination for machine components, motorcycle parts
            and engine oil. Quality products and dependable service.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a onClick={() => setPage("home")}>Home</a>
          <a onClick={() => setPage("about")}>About Us</a>
          <a onClick={() => setPage("allproducts")}>Products</a>
          <a onClick={() => setPage("contact")}>Contact</a>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>

          <a href="tel:+2348028682900">+258864737451</a>

          <a href="mailto:Johnarisiukwu@gmail.com">Johnarisiukwu@gmail.com</a>

          <a href="https://wa.me/258864737451" target="_blank" rel="noreferrer">
            WhatsApp
          </a>

          <p>Nampula, Mozambique</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} jEN Johnson Pecas Limitada. All rights
          reserved.
        </p>

        <p>Built for performance. Driven by reliability.</p>
      </div>
    </footer>
  );
}
