import { useEffect } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation
} from 'react-router-dom';

import IntroAnimation from './components/IntroAnimation';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import ExhibitionDetails from './pages/ExhibitionDetails';
import AchievementDetails from './pages/AchievementDetails';

import SEO from './components/SEO';

function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found | Antarang Art Studio"
        description="The page you are looking for could not be found."
        path="/404"
        noindex
      />

      <section className="not-found-page">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>Sorry, the page you are looking for does not exist.</p>
        <a href="/">Return to Home</a>
      </section>
    </>
  );
}

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname, search]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="app-layout">
        <IntroAnimation />
        <Navbar />

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />

            {/* Exhibition Details */}
            <Route
              path="/exhibitions/:slug"
              element={<ExhibitionDetails />}
            />

            {/* Achievement Details */}
            <Route
              path="/achievements/:slug"
              element={<AchievementDetails />}
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  );
}

export default App;
