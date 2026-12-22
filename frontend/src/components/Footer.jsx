import { useState } from 'react';
import { Link } from 'react-router-dom';
import { subscribeNewsletter } from '../services/api';
import Reveal from './Reveal';

export default function Footer({ company, onOpenQuote }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    if (!email.trim()) {
      setStatus({ type: 'error', message: 'Please enter your email address.' });
      return;
    }
    setSubmitting(true);
    try {
      const res = await subscribeNewsletter(email.trim());
      setStatus({ type: 'success', message: res.message });
      setEmail('');
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="container my-5">
        <Reveal variant="zoom">
          <div className="cta-banner d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-4">
            <div>
              <h2 className="text-white mb-2">Ready to Power Your Next Project?</h2>
              <p className="mb-0 text-white opacity-75">
                Speak directly with our certified electrical &amp; industrial engineering team.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-3 flex-shrink-0">
              <button
                type="button"
                className="btn btn-light text-dark px-4 py-3 fw-bold"
                onClick={onOpenQuote}
              >
                Get A Free Quote
              </button>
              <Link to="/contact" className="btn btn-outline-light px-4 py-3">
                Contact Us
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="footer pt-5 pb-4">
        <div className="container py-4">
          <div className="row g-5">
            <div className="col-lg-4 col-md-6">
              <div className="d-flex align-items-center gap-3 mb-3">
                <span className="brand-logo-wrap">
                  <img
                    src={company.logo}
                    alt="Ola Shai Global Services Ltd Logo"
                    className="brand-logo-badge"
                    width="44"
                    height="44"
                  />
                </span>
                <div>
                  <h5 className="text-white mb-0">{company.name}</h5>
                  <span className="small text-primary fw-semibold">
                    Electrical &amp; Industrial Engineering
                  </span>
                </div>
              </div>
              <p className="small mb-3">
                <i className="fa fa-map-marker-alt text-primary me-2" aria-hidden="true" />
                {company.address}
              </p>
              <p className="small mb-2">
                <i className="fa fa-phone-alt text-primary me-2" aria-hidden="true" />
                {company.phone}
                {company.phoneSecondary ? ` / ${company.phoneSecondary}` : ''}
              </p>
              <p className="small mb-3">
                <i className="fa fa-envelope text-primary me-2" aria-hidden="true" />
                {company.email}
              </p>
              <div className="d-flex gap-2">
                <a
                  className="topbar-social-link"
                  href={company.social.twitter}
                  aria-label="Twitter"
                >
                  <i className="fab fa-twitter" aria-hidden="true" />
                </a>
                <a
                  className="topbar-social-link"
                  href={company.social.facebook}
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook-f" aria-hidden="true" />
                </a>
                <a
                  className="topbar-social-link"
                  href={company.social.youtube}
                  aria-label="YouTube"
                >
                  <i className="fab fa-youtube" aria-hidden="true" />
                </a>
                <a
                  className="topbar-social-link"
                  href={company.social.linkedin}
                  aria-label="LinkedIn"
                >
                  <i className="fab fa-linkedin-in" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="col-lg-2 col-md-6">
              <h6 className="text-white text-uppercase mb-3">Quick Links</h6>
              <div className="d-flex flex-column gap-1">
                <Link className="footer-link" to="/about">
                  <i className="bi bi-chevron-right small text-primary" aria-hidden="true" />
                  About Us
                </Link>
                <Link className="footer-link" to="/service">
                  <i className="bi bi-chevron-right small text-primary" aria-hidden="true" />
                  Our Services
                </Link>
                <Link className="footer-link" to="/contact">
                  <i className="bi bi-chevron-right small text-primary" aria-hidden="true" />
                  Contact Us
                </Link>
                <Link className="footer-link" to="/about">
                  <i className="bi bi-chevron-right small text-primary" aria-hidden="true" />
                  Terms &amp; Condition
                </Link>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <h6 className="text-white text-uppercase mb-3">Business Hours</h6>
              {company.businessHours.map((slot) => (
                <div key={slot.days} className="mb-2">
                  <span className="d-block small text-white-50">{slot.days}</span>
                  <span className="fw-semibold text-white small">{slot.hours}</span>
                </div>
              ))}
            </div>

            <div className="col-lg-3 col-md-6">
              <h6 className="text-white text-uppercase mb-3">Newsletter</h6>
              <p className="small">
                Get updates on our electrical and industrial engineering projects.
              </p>
              <form
                onSubmit={handleSubmit}
                aria-labelledby="newsletter-heading"
                noValidate
              >
                <span id="newsletter-heading" className="visually-hidden">
                  Newsletter Signup
                </span>
                <label htmlFor="newsletter-email" className="visually-hidden">
                  Your email
                </label>
                <div className="d-flex flex-column gap-2">
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck="false"
                    className="form-control footer-newsletter-input"
                    placeholder="Your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary py-2"
                  >
                    {submitting ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </div>
                {status.message && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`small mt-2 mb-0 ${
                      status.type === 'error' ? 'text-warning' : 'text-info'
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </footer>

      <div className="copyright py-3">
        <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 small">
          <p className="mb-0">
            &copy;{' '}
            <Link className="fw-semibold text-white" to="/">
              {company.shortName}
            </Link>
            . All Rights Reserved.
          </p>
          <p className="mb-0 d-flex align-items-center gap-3">
            <span>
              Powered By{' '}
              <a
                className="fw-semibold text-primary"
                href={company.poweredBy.url}
                target="_blank"
                rel="noreferrer"
              >
                {company.poweredBy.name}
              </a>
            </span>
            <span aria-hidden="true">·</span>
            <Link className="text-white-50" to="/admin">
              Admin
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
