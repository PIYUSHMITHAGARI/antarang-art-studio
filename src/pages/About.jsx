
import SEO from '../components/SEO';
import '../styles/About.css';

const STUDIO_INFO = [
  {
    icon: '▧',
    label: 'ESTABLISHED',
    value: '2020'
  },
  {
    icon: '◎',
    label: 'OUR OBJECTIVE',
    value: 'To inspire creativity, nurture talent, and build a community of artists.'
  },
  {
    icon: '♧',
    label: 'OUR VISION',
    value: 'To be a leading academy that connects art, culture, and society.'
  }
];

const ARTISTS = [
  {
    id: 1,
    name: 'Shailesh Gurav',
    role: 'Founder & Director',
    image: '/images/artists/founder.jpeg',
    description: 'Artist and mentor with years of experience in fine arts.'
  },
  {
    id: 2,
    name: 'Dhananjay kalmbate',
    role: 'Fine Artist',
    image: '/images/artists/artist1.jpeg',
    description: 'Contemporary artist specialising in visual storytelling.'
  },
  {
    id: 3,
    name: 'Bhumik Prakash Gharat',
    role: 'Fine Artist',
    image: '/images/artists/artist2.jpeg',
    description: 'Expert in murals and large-scale art installations.'
  },
  {
    id: 4,
    name: 'Priyanshu jayendra mithagari ',
    role: 'Fine Artist',
    image: '/images/artists/artist3.jpeg',
    description: 'Expert in Portraits and large-scale art installations.'
  },
  {
    id: 5,
    name: 'Shree Pravin Madanlal Pardeshi ',
    role: 'Tabla Vishard',
    image: '/images/artists/artist4.jpeg',
    description: 'Tabla Visharad artist passionate about Indian classical music.'
  },
];

const ACHIEVEMENTS = [
  { id: 1, icon: '♧', number: '50+', label: 'Awards Won' },
  { id: 2, icon: '▧', number: '70+', label: 'Art Exhibitions' },
  { id: 3, icon: '▤', number: '200+', label: 'Students Trained' },
  { id: 4, icon: '◎', number: '6+', label: 'Years of Legacy' }
];

const EVENTS = [
  {
    id: 1,
    title: 'A young man’s journey to promote Konkan culture',
    year: '2021',
    image: '/images/artists/event1.jpg'
  },
  {
    id: 2,
    title: 'Antarang Annual Art Show',
    year: '2022',
    image: '/images/artists/event2.jpeg'
  },
  {
    id: 3,
    title: 'Art Exihibition of Young Artist',
    year: '2023',
    image: '/images/artists/event3.jpg'
  },
  {
    id: 4,
    title: 'Youth Art Festival',
    year: '2024',
    image: '/images/artists/event4.jpeg'
  }
];

function About() {
  return (
    <>
      <SEO
        title="About Antarang Art Studio | Art Academy in Virar"
        description="Discover the journey, founder, artists and creative vision of Antarang Art Studio, an academy promoting art and creativity in Virar, Maharashtra."
        path="/about"
      />
      <main className="about-page">

        {/* ABOUT INTRODUCTION */}
        <section className="about-intro">
          <div className="about-intro-text">
            <h1>ABOUT US</h1>
            <span className="art-heading-underline"></span>

            <p>
              Antarang Art Academy was established with a vision
              to nurture creativity and promote the joy of artistic
              expression.
            </p>
          </div>

          <div className="about-info-list">
            {STUDIO_INFO.map((item) => (
              <div className="about-info-item" key={item.label}>
                <span className="about-info-icon">{item.icon}</span>
                <h3>{item.label}</h3>
                <p>{item.value}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FOUNDERS AND ARTISTS */}
        <section className="about-artists-section">
          <div className="about-section-title">
            <h2>OUR FOUNDERS & ARTISTS</h2>
            <span className="art-heading-underline"></span>
          </div>

          <div className="about-artists-grid">
            {ARTISTS.map((artist) => (
              <article className="about-artist-card" key={artist.id}>
                <div className="about-artist-photo">
                  <img src={artist.image} alt={artist.name} />
                </div>

                <h3>{artist.name}</h3>
                <span className="about-artist-role">{artist.role}</span>
                <p>{artist.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS AND EVENTS */}
        <section className="about-achievements-section">
          <div className="about-section-title">
            <h2>ACHIEVEMENTS & MILESTONES</h2>
            <span className="art-heading-underline"></span>
          </div>

          <div className="about-achievements-content">

            <div className="about-stats-grid">
              {ACHIEVEMENTS.map((item) => (
                <article className="about-stat-card" key={item.id}>
                  <span className="about-stat-icon">{item.icon}</span>
                  <h3>{item.number}</h3>
                  <p>{item.label}</p>
                </article>
              ))}
            </div>

            <div className="about-events-grid">
              {EVENTS.map((event) => (
                <article className="about-event-card" key={event.id}>
                  <img src={event.image} alt={event.title} />
                  <div className="about-event-overlay">
                    <h3>{event.title}</h3>
                    <span>{event.year}</span>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

      </main>
    </>
  );
}

export default About;
