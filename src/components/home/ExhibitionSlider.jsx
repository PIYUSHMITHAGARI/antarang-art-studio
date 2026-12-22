import { useRef } from 'react';

import {
  FaChevronLeft,
  FaChevronRight,
  FaCalendarAlt,
  FaMapMarkerAlt
} from 'react-icons/fa';

const exhibitions = [
  {
    id: 1,
    title: 'Colors of Expression',
    type: 'Featured Exhibition',
    date: '15 - 20 June, 2027',
    location: 'Antarang Art Gallery',
    image: '/images/home/exhibition1.jpeg'
  },
  {
    id: 2,
    title: 'Watercolor Exploration',
    type: 'Workshop',
    date: '22 June, 2027',
    location: 'Antarang Art Studio',
    image: '/images/home/exhibition2.jpeg'
  },
  {
    id: 3,
    title: 'Beyond Boundaries',
    type: 'Future Exhibition',
    date: '05 - 12 July, 2027',
    location: 'Antarang Art Gallery',
    image: '/images/home/exhibition3.jpeg'
  },
  {
    id: 4,
    title: 'Portrait Mastery',
    type: 'Workshop',
    date: '13 July, 2027',
    location: 'Antarang Art Studio',
    image: '/images/home/exhibition4.jpeg'
  }
];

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
          className="slider-arrow"
          onClick={() => scrollSlider('prev')}
          aria-label="Previous exhibitions"
        >
          <FaChevronLeft />
        </button>

        <div className="exhibition-slider" ref={sliderRef}>

          {exhibitions.map((event) => (

            <article className="exhibition-card" key={event.id}>

              <img src={event.image} alt={event.title} />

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

              </div>

            </article>

          ))}

        </div>

        <button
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
