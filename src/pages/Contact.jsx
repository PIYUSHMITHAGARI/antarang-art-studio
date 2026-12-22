
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import SEO from '../components/SEO';

import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiClock,
  FiFacebook,
  FiInstagram,
  FiYoutube,
} from 'react-icons/fi';

import { FaWhatsapp } from 'react-icons/fa';

import '../styles/Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({
    type: '',
    message: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setStatus({ type: '', message: '' });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (sending) return;

    setSending(true);
    setStatus({ type: '', message: '' });

    const templateParams = {
      user_name: formData.name,
      user_email: formData.email,
      user_phone: formData.phone,
      subject: formData.subject,
      message: formData.message,
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        }
      );

      setStatus({
        type: 'success',
        message: "Thank you for reaching out! Your message has been sent successfully. We'll get back to you soon.",
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });

    } catch (error) {
      console.error('EmailJS error:', error);

      setStatus({
        type: 'error',
        message: 'Sorry, your message could not be sent. Please try again or contact us directly by email.',
      });

    } finally {
      setSending(false);
    }
  };

  const whatsappLink =
    'https://wa.me/917020768027?text=Hello%20Antarang%20Art%20Studio,%20I%20would%20like%20to%20know%20more.';

  return (
    <>
      <SEO
        title="Contact Antarang Art Studio | Art Classes in Virar"
        description="Contact Antarang Art Studio in Virar East for art classes, music classes, admissions, batch timings, workshops and creative services."
        path="/contact"
      />

      <main className="contact-page">

        {/* CONTACT FORM */}
        <section className="contact-form-section">

          <div className="contact-heading">
            <h1>CONTACT US</h1>
            <span className="art-heading-underline"></span>
            <h2>We'd Love to Hear From You!</h2>

            <p>
              Have a question about our courses or workshops?
              Fill out the form and we'll get back to you soon.
            </p>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>SEND US A MESSAGE</h3>

            <div className="contact-input-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                maxLength={100}
              />
            </div>

            <div className="contact-input-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                maxLength={254}
              />
            </div>

            <div className="contact-input-group">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                maxLength={20}
              />
            </div>

            <div className="contact-input-group">
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                maxLength={150}
              />
            </div>

            <div className="contact-input-group">
              <textarea
                name="message"
                rows="4"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                required
                maxLength={3000}
              />
            </div>

            <button
              type="submit"
              className="contact-submit-button"
              disabled={sending}
            >
              {sending ? 'Sending...' : 'Send Message'}
            </button>

            {status.message && (
              <p
                className={
                  status.type === 'success'
                    ? 'contact-success-message'
                    : 'contact-error-message'
                }
                role="status"
                aria-live="polite"
              >
                {status.message}
              </p>
            )}
          </form>

        </section>

        {/* ARTISTIC QUOTE */}
        <section className="contact-quote-section">
          <div className="contact-quote-content">
            <span className="quote-mark quote-mark-top">“</span>

            <blockquote>
              Art is not
              <br />
              what you see,
              <br />
              but what you
              <br />
              make others see.
            </blockquote>

            <span className="quote-mark quote-mark-bottom">”</span>

            <p className="quote-author">— Edgar Degas</p>
          </div>
        </section>

        {/* CONTACT INFORMATION */}
        <section className="contact-info-section">

          <h2>CONTACT INFORMATION</h2>

          <div className="contact-info-item">
            <FiPhone className="contact-info-icon" />
            <div>
              <h3>Phone</h3>
              <p>+91 7020768027</p>
            </div>
          </div>



          <div className="contact-info-item">
            <FiMail className="contact-info-icon" />
            <div>
              <h3>Email</h3>
              <p>antarangart1@gmail.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <FiMapPin className="contact-info-icon" />
            <div>
              <h3>Address</h3>
              <p>
                Shop no.11, Panchvati Bldg, RJ Nagar,
                <br />
                Phoolpada Road,
                <br />
                Virar (E), 401305
              </p>
            </div>
          </div>

          <div className="contact-info-item">
            <FiClock className="contact-info-icon" />
            <div>
              <h3>Timings</h3>
              <p>
                Monday - Saturday
                <br />
                Contact us for class timings.
                <br />
                Sunday: Closed
              </p>
            </div>
          </div>

          <div className="contact-social-section">
            <h2>FOLLOW US</h2>

            <div className="contact-social-links">

              <a
                href="https://www.facebook.com/share/19cmUmPb8N/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FiFacebook />
              </a>

              <a
                href="https://www.instagram.com/antarang_art_academy/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Instagram page"
              >
                <FiInstagram />
              </a>

              <a
                href="https://youtube.com/@shaileshgurav1861?si=MWZk8c3amwAuWJKO"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <FiYoutube />
              </a>

              {/* WHATSAPP SOCIAL ICON */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="contact-whatsapp-social"
              >
                <FaWhatsapp />
              </a>

            </div>
          </div>

        </section>

      </main>
    </>
  );
}

export default Contact;
