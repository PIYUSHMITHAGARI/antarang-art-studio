import { FaWhatsapp } from 'react-icons/fa';
import '../styles/FloatingWhatsApp.css';

function FloatingWhatsApp() {
  const phoneNumber = '917020768027';

  const message = encodeURIComponent(
    'Hello Antarang Art Studio! I would like to know more about your courses and classes.'
  );

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappLink}
      className="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Antarang Art Studio on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}

export default FloatingWhatsApp;
