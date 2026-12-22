
import ServiceCard from './ServiceCard';

function ServicesSection() {

  const services = [
    {
      title: 'Canvas Paintings',
      description: 'Beautiful original paintings on canvas.',
      image: '/images/services/canvas-painting.png',
      category: 'Canvas Paintings',
    },
    {
      title: 'Portrait Work',
      description: 'Realistic portraits created with artistic detail.',
      image: '/images/services/portrait-work.png',
      category: 'Portrait Work',
    },
    {
      title: 'Wall Paintings',
      description: 'Creative wall artwork for homes and interiors.',
      image: '/images/services/wall-painting.png',
      category: 'Wall Paintings',
    },
    {
      title: 'Cafe & Hotel Artworks',
      description: 'Unique artwork for cafes, hotels and businesses.',
      image: '/images/services/cafe-hotel.jpeg',
      category: 'Cafe & Hotel Artworks',
    },
    {
      title: 'Glass Paintings',
      description: 'Beautiful glass paintings and creative designs.',
      image: '/images/services/glass-painting.png',
      category: 'Glass Paintings',
    },
  ];

  return (
    <section className="services-section">

      <div className="art-heading light">
        <div className="art-heading-title">
          <h2>WHAT WE OFFER</h2>
        </div>
        <span className="art-heading-underline"></span>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <ServiceCard
            key={service.category}
            {...service}
          />
        ))}
      </div>

    </section>
  );
}

export default ServicesSection;
