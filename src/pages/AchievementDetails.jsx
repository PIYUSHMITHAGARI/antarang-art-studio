import { Link, useParams } from 'react-router-dom';
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaMapMarkerAlt,
} from 'react-icons/fa';

import SEO from '../components/SEO';
import { achievements } from '../data/achievements';
import '../styles/AchievementDetails.css';

function AchievementDetails() {
  const { slug } = useParams();

  const event = achievements.find(
    (item) => item.slug === slug
  );

  if (!event) {
    return (
      <div className="achievement-not-found">
        <h2>Event Not Found</h2>
        <Link to="/about">Back to About Us</Link>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={`${event.title} | Antarang Art Studio`}
        description={event.description}
        path={`/achievements/${event.slug}`}
        image={event.image}
      />

      <section className="achievement-details-page">

        {/* HERO SECTION */}
        <div className="achievement-hero">
          <img
            src={event.image}
            alt={event.title}
            className="achievement-hero-image"
          />

          <div className="achievement-hero-overlay">
            <span className="achievement-category">
              {event.category}
            </span>

            <h1>{event.title}</h1>

            <p>{event.year}</p>
          </div>
        </div>

        {/* EVENT INFORMATION */}
        <div className="achievement-info-container">

          <Link to="/about" className="achievement-back-link">
            <FaArrowLeft /> Back to About Us
          </Link>

          <div className="achievement-description">
            <h2>About This Event</h2>
            <div className="achievement-red-line"></div>

            <p>{event.description}</p>
          </div>

          <div className="achievement-event-info">

            <div className="achievement-info-item">
              <FaCalendarAlt />
              <div>
                <span>Year</span>
                <h3>{event.year}</h3>
              </div>
            </div>

            <div className="achievement-info-item">
              <FaMapMarkerAlt />
              <div>
                <span>Location</span>
                <h3>{event.location}</h3>
              </div>
            </div>

          </div>

        </div>

        {/* EVENT PHOTO GALLERY */}
        <section className="achievement-gallery-section">

          <div className="achievement-gallery-heading">
            <span>OUR MEMORIES</span>
            <h2>Event Gallery</h2>
            <div className="achievement-red-line"></div>
            <p>
              A collection of memorable moments from this event.
            </p>
          </div>

          <div className="achievement-gallery-grid">

            {event.gallery && event.gallery.length > 0 ? (
              event.gallery.map((photo, index) => (
                <div
                  className="achievement-gallery-card"
                  key={`${event.id}-${index}`}
                >
                  <img
                    src={photo}
                    alt={`${event.title} - Photo ${index + 1}`}
                    loading="lazy"
                  />
                </div>
              ))
            ) : (
              <p className="achievement-no-photos">
                Event photos will be available soon.
              </p>
            )}

          </div>

        </section>

      </section>
    </>
  );
}

export default AchievementDetails;
