
import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import '../styles/Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  // Hide Enquire Now button on Contact page
  const hideEnquiryButton = location.pathname === '/contact';

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Courses', path: '/courses' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <header className="navbar">
      <Link
        to="/"
        className="nav-logo"
        onClick={closeMenu}
        aria-label="Antarang Art Studio home"
      >
        <img
          src="/images/logo.jpeg"
          alt="Antarang Art Studio"
          width="60"
          height="60"
        />

        <span>ANTARANG ART STUDIO</span>
      </Link>

      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <nav
        id="primary-navigation"
        className={`nav-links ${menuOpen ? 'active' : ''}`}
        aria-label="Main navigation"
      >
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            onClick={closeMenu}
          >
            {item.name}
          </NavLink>
        ))}

        {!hideEnquiryButton && (
          <Link
            to="/contact"
            className="nav-enquiry"
            onClick={closeMenu}
          >
            Enquire Now
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
