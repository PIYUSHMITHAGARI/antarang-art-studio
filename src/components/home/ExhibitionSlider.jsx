import { useRef } from 'react';
import { Link } from 'react-router-dom';

import {
  FaChevronLeft,
  FaChevronRight,
  FaCalendarAlt,
  FaMapMarkerAlt
} from 'react-icons/fa';

import { exhibitions } from '../../data/exhibitions';

function ExhibitionSlider() {
  const sliderRef = useRef(null);

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === 'next' ? 320 : -320,
      behavior: 'smooth'
    });
  };

  return (
    <section className="exhibition-section">

      <div className="art-heading light">
        <div className="art-heading-title">
          <h2>Upcoming Exhibitions & Workshops</h2>
        </div>

        <span className="art-heading-underline"></span>
      </div>

      <div className="exhibition-wrapper">

        <button
          type="button"
          className="slider-arrow"
          onClick={() => scrollSlider('prev')}
          aria-label="Previous exhibitions"
        >
          <FaChevronLeft />
        </button>

        <div className="exhibition-slider" ref={sliderRef}>

          {exhibitions.map((event) => (

            <Link
              to={`/exhibitions/${event.slug}`}
              className="exhibition-card"
              key={event.id}
              aria-label={`View details for ${event.title}`}
            >

              <img
                src={event.image}
                alt={event.title}
              />

              <div className="exhibition-overlay">

                <span className="event-type">
                  {event.type}
                </span>

                <h3>{event.title}</h3>

                <p>
                  <FaCalendarAlt />
                  {event.date}
                </p>

                <p>
                  <FaMapMarkerAlt />
                  {event.location}
                </p>

                <span className="view-exhibition">
                  View Details →
                </span>

              </div>

            </Link>

          ))}

        </div>

        <button
          type="button"
          className="slider-arrow"
          onClick={() => scrollSlider('next')}
          aria-label="Next exhibitions"
        >
          <FaChevronRight />
        </button>

      </div>

    </section>
  );
}

export default ExhibitionSlider;
