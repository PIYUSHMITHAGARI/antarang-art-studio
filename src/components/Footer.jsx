import { Link } from 'react-router-dom';

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp
} from 'react-icons/fa';

import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">

          <div className="footer-logo">
            <img src="/images/footer-logo.png" alt="Antarang Logo" />
            <h3>ANTARANG ART STUDIO</h3>
          </div>

          <p>
            A creative space where passion meets purpose,
            imagination becomes reality, and every artist
            gets the opportunity to express their creativity.
          </p>

        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>

          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/courses">Courses</Link>
          <Link to="/gallery">Gallery</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div className="footer-social">
          <h4>Follow Us</h4>

          <p>Stay connected with our creative journey.</p>

          <div className="social-icons">

            <a
              href="https://www.instagram.com/antarang_art_academy/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit our Instagram page"
            >              <FaInstagram />
            </a>

            <a href="https://www.facebook.com/share/19cmUmPb8N/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="https://youtube.com/@shaileshgurav1861?si=MWZk8c3amwAuWJKO"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube">
              <FaYoutube />
            </a>

            <a
              href="https://wa.me/917020768027?text=Hello%20Antarang%20Art%20Studio,%20I%20would%20like%20to%20know%20more."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
            >
              <FaWhatsapp />
            </a>

          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Antarang Art Studio.
          All Rights Reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
