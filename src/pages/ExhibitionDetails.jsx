import { Link, useParams } from 'react-router-dom';

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaArrowLeft
} from 'react-icons/fa';

import { exhibitions } from '../data/exhibitions';
import SEO from '../components/SEO';

import '../styles/ExhibitionDetails.css';

function ExhibitionDetails() {
  const { slug } = useParams();

  const event = exhibitions.find(
    (item) => item.slug === slug
  );

  if (!event) {
    return (
      <section className="exhibition-not-found">
        <h1>Exhibition Not Found</h1>
        <p>Sorry, this exhibition could not be found.</p>

        <Link to="/" className="exhibition-back-button">
          Back to Home
        </Link>
      </section>
    );
  }

  return (
    <>
      <SEO
        title={`${event.title} | Antarang Art Studio`}
        description={event.description}
        path={`/exhibitions/${event.slug}`}
        image={event.image}
      />

      <section className="exhibition-details-page">

        {/* Exhibition Hero */}

        <div className="exhibition-details-hero">

          <img
            src={event.image}
            alt={event.title}
            className="exhibition-details-image"
          />

          <div className="exhibition-details-hero-overlay">

            <span className="details-event-type">
              {event.type}
            </span>

            <h1>{event.title}</h1>

            <p>
              Discover creativity, imagination and artistic expression.
            </p>

          </div>

        </div>

        {/* Exhibition Information */}

        <div className="exhibition-details-container">

          <Link to="/" className="exhibition-back-link">
            <FaArrowLeft />
            Back to Home
          </Link>

          <div className="exhibition-information">

            <div className="exhibition-about">

              <span className="details-section-label">
                ANTARANG ART STUDIO
              </span>

              <h2>About This Event</h2>

              <p>{event.description}</p>

              <p>
                Join us at Antarang Art Studio and experience
                the beauty of art, creativity and artistic learning.
              </p>

            </div>

            <div className="exhibition-event-info">

              <h2>Event Information</h2>

              <div className="event-info-item">
                <FaCalendarAlt />

                <div>
                  <span>Date</span>
                  <p>{event.date}</p>
                </div>
              </div>

              <div className="event-info-item">
                <FaMapMarkerAlt />

                <div>
                  <span>Venue</span>
                  <p>{event.location}</p>
                </div>
              </div>

              <div className="event-info-item">
                <div>
                  <span>Event Type</span>
                  <p>{event.type}</p>
                </div>
              </div>

              <Link
                to="/contact"
                className="exhibition-enquiry-button"
              >
                Enquire About This Event
              </Link>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default ExhibitionDetails;
