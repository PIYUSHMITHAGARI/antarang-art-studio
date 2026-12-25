
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';
import '../styles/Gallery.css';

const CATEGORIES = [
  'All',
  'Glass Paintings',
  'Wall Paintings',
  'Portrait Work',
  'Cafe & Hotel Artworks',
  'Canvas Paintings',
];

const ARTWORKS = [
  {
    id: 1,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass1.jpg',
  },
  {
    id: 2,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass5.jpg',
  },
  {
    id: 3,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass6.jpg',
  },
  {
    id: 4,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass7.jpg',
  },
  {
    id: 5,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass8.jpg',
  },
  {
    id: 6,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass9.jpg',
  },
  {
    id: 7,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass2.png',
  },
  {
    id: 8,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass3.png',
  },
  {
    id: 9,
    title: 'Glass Painting Design 2',
    category: 'Glass Paintings',
    image: '/images/gallery/glass4.png',
  },
  {
    id: 10,
    title: 'Creative Wall Painting',
    category: 'Wall Paintings',
    image: '/images/gallery/wall1.png',
  },
  {
    id: 11,
    title: 'Creative Wall Painting',
    category: 'Wall Paintings',
    image: '/images/gallery/wall2.png',
  },
  {
    id: 12,
    title: 'Creative Wall Painting',
    category: 'Wall Paintings',
    image: '/images/gallery/wall3.png',
  },
  {
    id: 13,
    title: 'Wall Art Design',
    category: 'Wall Paintings',
    image: '/images/gallery/wall4.png',
  },
  {
    id: 14,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait1.png',
  },
  {
    id: 15,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait5.png',
  },
  {
    id: 16,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait6.png',
  },
  {
    id: 17,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait7.png',
  },
  {
    id: 18,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait8.png',
  },
  {
    id: 19,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait9.png',
  },
  {
    id: 20,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait2.png',
  },
  {
    id: 21,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait3.png',
  },
  {
    id: 22,
    title: 'Portrait Artwork 2',
    category: 'Portrait Work',
    image: '/images/gallery/portrait4.png',
  },
  {
    id: 23,
    title: 'Cafe Interior Artwork',
    category: 'Cafe & Hotel Artworks',
    image: '/images/gallery/cafe1.jpeg',
  },
  {
    id: 24,
    title: 'Cafe Interior Artwork',
    category: 'Cafe & Hotel Artworks',
    image: '/images/gallery/cafe1.jpeg',
  },
  {
    id: 25,
    title: 'Cafe Interior Artwork',
    category: 'Cafe & Hotel Artworks',
    image: '/images/gallery/cafe1.jpeg',
  },
  {
    id: 26,
    title: 'Hotel Wall Artwork',
    category: 'Cafe & Hotel Artworks',
    image: '/images/gallery/cafe1.jpeg',
  },
  {
    id: 27,
    title: 'Canvas Landscape',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas1.png',
  },
  {
    id: 28,
    title: 'Canvas Landscape',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas2.png',
  },
  {
    id: 29,
    title: 'Canvas Landscape',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas3.png',
  },
  {
    id: 30,
    title: 'Canvas Abstract Art',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas4.jpeg',
  },
  {
    id: 31,
    title: 'Canvas Abstract Art',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas5.jpeg',
  },
  {
    id: 32,
    title: 'Wall Art Design',
    category: 'Wall Paintings',
    image: '/images/gallery/wall5.png',
  },
  {
    id: 33,
    title: 'Wall Art Design',
    category: 'Wall Paintings',
    image: '/images/gallery/wall6.jpeg',
  }, {
    id: 34,
    title: 'Wall Art Design',
    category: 'Wall Paintings',
    image: '/images/gallery/wall7.png',
  }, {
    id: 35,
    title: 'Wall Art Design',
    category: 'Wall Paintings',
    image: '/images/gallery/wall8.png',
  },
  {
    id: 36,
    title: 'Wall Art Design',
    category: 'Wall Paintings',
    image: '/images/gallery/wall9.png',
  },
  {
    id: 37,
    title: 'Canvas Landscape',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas6.jpeg',
  },
  {
    id: 38,
    title: 'Canvas Landscape',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas7.jpeg',
  },
  {
    id: 39,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass10.jpeg',
  },
  {
    id: 40,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass11.jpeg',
  },
  {
    id: 41,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait10.jpeg',
  },
  {
    id: 42,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait11.jpeg',
  },
  {
    id: 43,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait12.jpeg',
  },
  {
    id: 44,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait13.jpeg',
  },
  {
    id: 45,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait14.jpeg',
  },
  {
    id: 46,
    title: 'Canvas Landscape',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas8.jpeg',
  },
  {
    id: 47,
    title: 'Canvas Landscape',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas9.jpeg',
  },
  {
    id: 48,
    title: 'Canvas Landscape',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas10.jpeg',
  },
  {
    id: 49,
    title: 'Canvas Landscape',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas11.jpeg',
  },
  {
    id: 50,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass12.jpeg',
  },
  {
    id: 51,
    title: 'Glass Painting Design 1',
    category: 'Glass Paintings',
    image: '/images/gallery/glass13.jpeg',
  },
  {
    id: 52,
    title: 'Canvas Landscape',
    category: 'Canvas Paintings',
    image: '/images/gallery/canvas12.jpeg',
  },
  {
    id: 53,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait15.jpeg',
  },
  {
    id: 54,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait16.jpeg',
  },
  {
    id: 55,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait17.jpeg',
  },
  {
    id: 56,
    title: 'Portrait Artwork 1',
    category: 'Portrait Work',
    image: '/images/gallery/portrait18.jpeg',
  },
];

function Gallery() {

  const [searchParams, setSearchParams] = useSearchParams();

  const requestedCategory = searchParams.get('category');

  const selectedCategory = CATEGORIES.includes(requestedCategory)
    ? requestedCategory
    : 'All';

  const filteredArtworks =
    selectedCategory === 'All'
      ? ARTWORKS
      : ARTWORKS.filter(
        (artwork) => artwork.category === selectedCategory
      );

  const handleCategoryChange = (category) => {

    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }

  };

  return (
    <>
      <SEO
        title="Art Gallery | Paintings, Portraits & Wall Art | Antarang"
        description="Explore glass paintings, wall paintings, portraits, canvas paintings and creative artworks by Antarang Art Studio in Virar."
        path="/gallery"
      />
      <section className="gallery-page">

        <div className="gallery-section">

          {/* Gallery Heading */}
          <div className="gallery-heading">

            <p className="gallery-eyebrow">
              OUR CREATIVE COLLECTION
            </p>

            <div className="art-heading">
              <div className="art-heading-title">
                <h1> ARTWORK GALLERY</h1>
              </div>
              <span className="art-heading-underline"></span>
            </div>
            <p>
              Explore our artworks and creative expressions.
            </p>

          </div>

          {/* Category Filters */}
          <div className="gallery-filter-bar">

            {CATEGORIES.map((category) => (

              <button
                key={category}
                className={`gallery-filter-btn ${selectedCategory === category ? 'active' : ''
                  }`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>

            ))}

          </div>

          {/* Artwork Grid */}
          <div className="gallery-grid">

            {filteredArtworks.length > 0 ? (

              filteredArtworks.map((artwork) => (

                <div className="gallery-card" key={artwork.id}>
                  <div className="gallery-image">
                    <img
                      src={artwork.image}
                      alt={artwork.title}
                      loading="lazy"
                    />
                  </div>
                </div>

              ))

            ) : (

              <p>No artworks available in this category yet.</p>

            )}

          </div>

        </div>

      </section>
    </>
  );
}

export default Gallery;
