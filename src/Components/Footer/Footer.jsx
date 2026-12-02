export default function Footer({setPage}) {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="logo">
            <span className="logo-icon">⚙</span>
            <span>
              <strong>JOHN<span>PRO</span></strong>
              <small>MACHINE & MOTOR PARTS</small>
            </span>
          </a>

          <p>
            Your trusted destination for machine, motor and engine
            parts. Quality products and dependable service.
          </p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <a onClick={() => setPage('home')}>Home</a>
          <a onClick={() => setPage('about')}>About Us</a>
          <a onClick={() => setPage('allproducts')}>Products</a>
          <a onClick={() => setPage('contact')}>Contact</a>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>

          <a href="tel:+2348028682900">
            +234 8028682900
          </a>

          <a href="mailto:bmaurice367@gmail.com">
            bmaurice367@gmail.com
          </a>

          <a
            href="https://wa.me/2348028682900"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>

          <p>Nampula, Mozambique</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} JOHNPRO. All rights reserved.</p>

        <p>Built for performance. Driven by reliability.</p>
      </div>
    </footer>
  );
}