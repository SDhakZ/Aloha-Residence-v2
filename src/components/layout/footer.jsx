import { contactDetails } from "../../config/contact";
import { Link } from "react-router-dom";
import LogoMinimalWhite from "../../assets/logo-minimal-white";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-invitation">
          <div>
            <h2>Find your space at Aloha.</h2>
            <p>Talk to us about our residences and penthouses.</p>
          </div>
          <Link to="/contact/" className="site-button site-button-light">Enquire about a residence</Link>
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="Aloha Residence home"><LogoMinimalWhite /></Link>
            <p>Refined living in Jawalakhel,<br />Lalitpur, Nepal.</p>
          </div>
          <nav aria-label="Footer navigation">
            <h3>Explore</h3>
            <Link to="/">Home</Link>
            <Link to="/residence/">Residences</Link>
            <Link to="/amenities/">Amenities</Link>
            <Link to="/layouts/">Floor plans</Link>
            <Link to="/contact/">Contact</Link>
          </nav>
          <div>
            <h3>Visit us</h3>
            <address>
              <a href="https://maps.app.goo.gl/tU7tyWEoLYehp4ZX7" target="_blank" rel="noopener noreferrer">Jawalakhel, Lalitpur</a>
              <p>P.O. Box 7348<br />Kathmandu, Nepal</p>
            </address>
          </div>
          <div className="footer-contact">
            <h3>Get in touch</h3>
            <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
            <a href={contactDetails.phones[0].href}>{contactDetails.phones[0].label}</a>
            <a href={contactDetails.phones[1].href}>{contactDetails.phones[1].label}</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Aloha Residence. All rights reserved.</p>
          <nav aria-label="Legal"><Link to="/privacy-policy/">Privacy policy</Link><Link to="/terms-and-conditions/">Terms & conditions</Link><button type="button" onClick={() => window.dispatchEvent(new Event('aloha-cookie-settings'))}>Cookie settings</button></nav>
        </div>
      </div>
    </footer>
  );
}
