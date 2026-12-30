import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import AdmissionEnquiry from '../components/AdmissionEnquiry';
import '../styles/Courses.css';

const COURSES = [
  {
    id: 1,
    title: 'Drawing & Painting Classes',
    age: '5 Years & Above',
    days: 'Saturday & Sunday',
    image: '/images/courses/drawing.jpeg',
    batches: [
      'Batch A: 9:00 AM – 10:30 AM',
      'Batch B: 11:00 AM – 12:30 PM',
      'Batch C: 3:00 PM – 4:30 PM',
      'Batch D: 5:00 PM – 6:30 PM',
    ],
    fees: [
      'Age 5 to Class 5: ₹700 / Month',
      'Class 6 to Class 10: ₹800 / Month',
      'Class 11 & Above: ₹1,000 / Month',
    ],
    admissionFee: '₹500 (One-Time Admission Fee)',
  },
  {
    id: 2,
    title: 'Singing Classes',
    days: 'Monday & Wednesday',
    time: '7:00 PM – 8:00 PM',
    fee: '₹1,200 / Month',
    admissionFee: '₹500 (One-Time Admission Fee)',
    image: '/images/courses/singing.jpeg',
  },
  {
    id: 3,
    title: 'Tabla Classes',
    days: 'Tuesday & Friday',
    time: '6:30 PM – 8:00 PM',
    fee: '₹1,200 / Month',
    admissionFee: '₹500 (One-Time Admission Fee)',
    image: '/images/courses/tabla.jpeg',
  },
  {
    id: 4,
    title: 'Other Music Classes',
    description: 'Explore and learn more musical instruments.',
    activities: ['Harmonium', 'Guitar'],
    image: '/images/courses/music.jpeg',
  },
  {
    id: 5,
    title: 'Additional Activities',
    description: 'Discover creativity through art and hands-on activities.',
    activities: [
      'Calligraphy',
      'Canvas Painting',
      'Sketching & Shading',
      'Creative Art & Craft Workshops',
      'Festival Special Workshops',
    ],
    image: '/images/courses/activities.jpeg',
  },
];

const STUDENT_ARTWORKS = [
  { id: 1, image: '/images/courses/artwork1.jpeg', title: 'Portrait Drawing' },
  { id: 2, image: '/images/courses/artwork2.jpeg', title: 'Colorful Landscape' },
  { id: 3, image: '/images/courses/artwork3.jpeg', title: 'Nature Painting' },
  { id: 4, image: '/images/courses/artwork4.jpeg', title: 'Pencil Sketch' },
  { id: 5, image: '/images/courses/artwork5.jpeg', title: 'Creative Artwork' },
  { id: 6, image: '/images/courses/artwork6.jpeg', title: 'Abstract Painting' },
];

function Courses() {
  return (
    <>
      <SEO
        title="Drawing, Painting, Singing & Tabla Classes in Virar"
        description="Explore drawing, painting, singing, tabla, harmonium, guitar and creative art classes at Antarang Art Studio in Virar, Maharashtra."
        path="/courses"
      />

      <main className="courses-page">

        {/* COURSES SECTION */}
        <section className="courses-list-section" id="course-list">

          <div className="courses-section-heading">
            <div className="art-heading">
              <div className="art-heading-title">
                <h1>OUR COURSES</h1>
              </div>
              <span className="art-heading-underline"></span>
            </div>

            {/* <p id="sub-heading">
              Explore your creativity and discover your passion
              with Antarang Art Academy.
            </p> */}
          </div>

          {/* ALL SIX CARDS IN ONE GRID */}
          <div className="courses-grid">

            {COURSES.map((course) => (
              <article className="course-card" key={course.id}>

                <div className="course-image">
                  <img src={course.image} alt={course.title} />
                </div>

                <div className="course-content">

                  <h2>{course.title}</h2>

                  {course.description && (
                    <p className="course-description">
                      {course.description}
                    </p>
                  )}

                  <div className="course-details">

                    {course.age && (
                      <p>
                        <span>Age Group:</span> {course.age}
                      </p>
                    )}

                    {course.days && (
                      <p>
                        <span>Days:</span> {course.days}
                      </p>
                    )}

                    {course.time && (
                      <p>
                        <span>Timing:</span> {course.time}
                      </p>
                    )}

                    {course.batches && (
                      <div className="course-extra-details">
                        <h3>Available Batches</h3>
                        <ul>
                          {course.batches.map((batch, index) => (
                            <li key={index}>{batch}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {course.fees && (
                      <div className="course-extra-details">
                        <h3>Monthly Fees</h3>
                        <ul>
                          {course.fees.map((fee, index) => (
                            <li key={index}>{fee}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {course.fee && (
                      <p>
                        <span>Monthly Fees:</span> {course.fee}
                      </p>
                    )}

                    {course.admissionFee && (
                      <p className="course-admission-fee">
                        <span>Admission:</span> {course.admissionFee}
                      </p>
                    )}

                    {course.activities && (
                      <div className="course-extra-details">
                        <h3>
                          {course.id === 4
                            ? 'Available Instruments'
                            : 'Activities Included'}
                        </h3>

                        <ul>
                          {course.activities.map((activity, index) => (
                            <li key={index}>{activity}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {(course.id === 4 || course.id === 5) && (
                      <p className="course-contact-note">
                        Contact us for schedule and fee details.
                      </p>
                    )}

                  </div>

                  <Link to="/contact" className="course-enroll-button">
                    Enquire Now
                  </Link>

                </div>
              </article>
            ))}

            {/* UPCOMING EXHIBITION AS A NORMAL CARD */}
            <article className="course-card exhibition-course-card">

              <div className="course-image">
                <img
                  src="/images/exhibitions/upcoming-exhibition.jpeg"
                  alt="Upcoming Antarang Art Studio exhibition"
                />
              </div>

              <div className="course-content">

                <h2>Our Next Art Exhibition</h2>

                <span className="exhibition-status">
                  COMING SOON
                </span>

                <div className="course-details exhibition-card-details">
                  <p>
                    Explore a beautiful collection of artworks showcasing
                    creativity, imagination and artistic talent.
                  </p>

                  <p>
                    <span>Event:</span> Upcoming Art Exhibition
                  </p>

                  <p>
                    <span>Date:</span> To Be Announced
                  </p>

                  <p>
                    <span>Venue:</span> To Be Announced
                  </p>
                </div>

                <Link to="/contact" className="course-enroll-button">
                  Enquire Now
                </Link>

              </div>
            </article>

          </div>
        </section>

        {/* ADMISSION ENQUIRY FORM */}
        <AdmissionEnquiry />

        {/* STUDENT ARTWORK SHOWCASE */}
        <section className="student-artwork-section">

          <div className="courses-section-heading">
            <div className="art-heading">
              <div className="art-heading-title">
                <h2>STUDENT ARTWORK SHOWCASE</h2>
              </div>
              <span className="art-heading-underline"></span>
            </div>

            <p>
              A glimpse of creativity and talent from our students.
            </p>
          </div>

          <div className="student-artwork-grid">
            {STUDENT_ARTWORKS.map((artwork) => (
              <div className="student-artwork-card" key={artwork.id}>
                <img src={artwork.image} alt={artwork.title} />
              </div>
            ))}
          </div>

        </section>

      </main>
    </>
  );
}

export default Courses;