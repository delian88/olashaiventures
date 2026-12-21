import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar({ company, onOpenQuote }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav
      className={`navbar navbar-expand-lg bg-white navbar-light sticky-top py-0 pe-lg-5 pe-3 site-navbar ${
        scrolled ? 'is-scrolled' : ''
      }`}
      aria-label="Primary Navigation"
    >
      <Link className="navbar-brand ps-4 ps-lg-5 me-0" to="/" onClick={closeMenu}>
        <img
          src={company.logo}
          alt="Ola-Shai Ventures Logo"
          className="brand-logo-badge"
          width="44"
          height="44"
        />
        <span className="brand-title fw-bold">{company.name}</span>
      </Link>

      <button
        type="button"
        className="navbar-toggler me-0"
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
        <div className="navbar-nav ms-auto p-4 p-lg-0">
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

        <button
          type="button"
          className="btn btn-primary px-3 py-2 d-none d-lg-block"
          onClick={onOpenQuote}
        >
          Get A Quote
        </button>

        <div className="px-4 pb-4 d-lg-none">
          <button
            type="button"
            className="btn btn-primary w-100 py-2"
            onClick={() => {
              closeMenu();
              onOpenQuote();
            }}
          >
            Get A Quote
          </button>
        </div>
      </div>
    </nav>
  );
}
