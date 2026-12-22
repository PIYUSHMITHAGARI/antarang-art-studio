
import { Link } from 'react-router-dom';

function ServiceCard({ title, description, image, category }) {
  return (
    <Link
      to={`/gallery?category=${encodeURIComponent(category)}`}
      className="service-card-link"
      aria-label={`Explore ${title} artworks`}
    >
      <div className="service-card">
        <div className="service-image">
          <img src={image} alt={title} />
        </div>

        <div className="service-content">
          <h3>{title}</h3>
          <p>{description}</p>
          <span>Explore Artwork →</span>
        </div>
      </div>
    </Link>
  );
}

export default ServiceCard;
