import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>TechCorp</h3>
          <p>Building innovative solutions for businesses worldwide.</p>
          <div className="social-links">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="Twitter">𝕏</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="Instagram">📷</a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/portfolio">Portfolio</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li><a href="/services">Web Development</a></li>
            <li><a href="/services">Mobile Apps</a></li>
            <li><a href="/services">Cloud Solutions</a></li>
            <li><a href="/services">Consulting</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact</h4>
          <p>📧 info@techcorp.com</p>
          <p>📱 +1 (555) 123-4567</p>
          <p>📍 123 Tech Street, Digital City, DC 12345</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {currentYear} TechCorp. All rights reserved. | <a href="#">Privacy Policy</a> | <a href="#">Terms of Service</a></p>
      </div>
    </footer>
  );
}
