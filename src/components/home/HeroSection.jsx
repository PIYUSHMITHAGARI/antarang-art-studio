
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import "../../styles/HeroSection.css";
const heroImages = [
  '/images/home/hero-art1.jpeg',
  '/images/home/hero-art2.jpeg',
  '/images/home/hero-art3.jpeg',
  '/images/home/hero-art4.jpeg',
  '/images/home/hero-art5.jpeg',

];

function HeroSection() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero-section">

      <div className="hero-content">
        <span className="hero-subtitle">WELCOME TO ANTARANG</span>

        <h1>Where Art Comes to Life</h1>

        <p>
          Antarang Art Studio is a creative space where imagination
          meets expression. Discover your artistic journey with us.
        </p>

        <Link to="/about" className="hero-button">
          Explore Our World
        </Link>
      </div>

      <div className="hero-image-container">

        {heroImages.map((image, index) => (
          <img
            key={image}
            src={image}
            alt={`Antarang Art Studio artwork ${index + 1}`}
            className={`hero-image ${activeImage === index ? 'active' : ''
              }`}
          />
        ))}

        <div className="hero-slider-dots">
          {heroImages.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`hero-dot ${activeImage === index ? 'active' : ''
                }`}
              onClick={() => setActiveImage(index)}
              aria-label={`Show hero image ${index + 1}`}
              aria-pressed={activeImage === index}
            />
          ))}
        </div>

      </div>

    </section>
  );
}

export default HeroSection;
