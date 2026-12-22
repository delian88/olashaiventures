import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ company, onOpenQuote }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light sticky-top site-navbar ${
        scrolled ? 'is-scrolled' : ''
      }`}
      aria-label="Primary Navigation"
    >
      <div className="container">
        <Link className="navbar-brand brand-lockup me-0" to="/" onClick={closeMenu}>
          <span className="brand-logo-wrap">
            <img
              src={company.logo}
              alt="Ola Shai Global Services Ltd Logo"
              className="brand-logo-badge"
              width="46"
              height="46"
            />
          </span>
          <span>
            <span className="brand-title">{company.name}</span>
            <span className="brand-subtitle">Electrical &amp; Industrial</span>
          </span>
        </Link>

        <button
          type="button"
          className="navbar-toggler border-0"
          aria-controls="navbarCollapse"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div
          className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}
          id="navbarCollapse"
        >
          <div className="navbar-nav mx-auto py-3 py-lg-0">
            <NavLink
              to="/"
              end
              onClick={closeMenu}
              className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={closeMenu}
              className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}
            >
              About
            </NavLink>
            <NavLink
              to="/service"
              onClick={closeMenu}
              className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}
            >
              Services
            </NavLink>
            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) => `nav-item nav-link ${isActive ? 'active' : ''}`}
            >
              Contact
            </NavLink>
          </div>

          <div className="pb-3 pb-lg-0">
            <button
              type="button"
              className="btn btn-primary px-4 py-2 d-inline-flex align-items-center gap-2"
              onClick={() => {
                closeMenu();
                onOpenQuote();
              }}
            >
              <span>Get A Quote</span>
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
