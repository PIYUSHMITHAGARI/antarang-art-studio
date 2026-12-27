import { Link, useParams } from 'react-router-dom';

import {
  FaArrowLeft,
  FaCalendarAlt,
  FaMapMarkerAlt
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
      <section className="achievement-not-found">
        <h1>Achievement Not Found</h1>
        <p>Sorry, this achievement could not be found.</p>

        <Link to="/about" className="achievement-back-button">
          Back to About Us
        </Link>
      </section>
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

      <main className="achievement-details-page">

        {/* HERO IMAGE */}
        <section className="achievement-details-hero">

          <img
            src={event.image}
            alt={event.title}
            className="achievement-hero-image"
          />

          <div className="achievement-hero-overlay">
            <span>{event.category}</span>
            <h1>{event.title}</h1>
            <p>Celebrating creativity and artistic achievements.</p>
          </div>

        </section>

        {/* ACHIEVEMENT INFORMATION */}
        <section className="achievement-content">

          <Link to="/about" className="achievement-back-link">
            <FaArrowLeft />
            Back to About Us
          </Link>

          <div className="achievement-information-grid">

            <div className="achievement-description">

              <span className="achievement-label">
                ANTARANG ART STUDIO
              </span>

              <h2>About This Achievement</h2>

              <p>{event.description}</p>

            </div>

            <div className="achievement-info-card">

              <h2>Event Information</h2>

              <div className="achievement-info-item">
                <FaCalendarAlt />

                <div>
                  <span>Year</span>
                  <p>{event.year}</p>
                </div>
              </div>

              <div className="achievement-info-item">
                <FaMapMarkerAlt />

                <div>
                  <span>Location</span>
                  <p>{event.location}</p>
                </div>
              </div>

              <div className="achievement-info-item">
                <div>
                  <span>Category</span>
                  <p>{event.category}</p>
                </div>
              </div>

            </div>

          </div>

          {/* EVENT PHOTO GALLERY */}
          <div className="achievement-gallery-section">

            <div className="achievement-gallery-heading">
              <h2>Event Gallery</h2>
              <span className="art-heading-underline"></span>
            </div>

            <div className="achievement-gallery-grid">
              {event.gallery.map((photo, index) => (
                <div className="achievement-gallery-image" key={photo + index}>
                  <img
                    src={photo}
                    alt={`${event.title} photograph ${index + 1}`}
                  />
                </div>
              ))}
            </div>

          </div>

        </section>

      </main>
    </>
  );
}

export default AchievementDetails;
