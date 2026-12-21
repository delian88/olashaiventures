import { useState } from 'react';
import { Link } from 'react-router-dom';
import { subscribeNewsletter } from '../services/api';

export default function Footer({ company }) {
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
      <footer className="container-fluid bg-dark footer mt-5 py-5">
        <div className="container py-5">
          <div className="row g-5">
            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-4">Our Office</h5>
              <p className="mb-2">
                <i className="fa fa-map-marker-alt me-3" aria-hidden="true" />
                {company.address}
              </p>
              <p className="mb-2">
                <i className="fa fa-phone-alt me-3" aria-hidden="true" />
                {company.phone}
              </p>
              <p className="mb-2">
                <i className="fa fa-envelope me-3" aria-hidden="true" />
                {company.email}
              </p>
              <div className="d-flex pt-3">
                <a
                  className="btn btn-square btn-primary rounded-circle me-2"
                  href={company.social.twitter}
                  aria-label="Twitter"
                >
                  <i className="fab fa-twitter" aria-hidden="true" />
                </a>
                <a
                  className="btn btn-square btn-primary rounded-circle me-2"
                  href={company.social.facebook}
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook-f" aria-hidden="true" />
                </a>
                <a
                  className="btn btn-square btn-primary rounded-circle me-2"
                  href={company.social.youtube}
                  aria-label="YouTube"
                >
                  <i className="fab fa-youtube" aria-hidden="true" />
                </a>
                <a
                  className="btn btn-square btn-primary rounded-circle me-2"
                  href={company.social.linkedin}
                  aria-label="LinkedIn"
                >
                  <i className="fab fa-linkedin-in" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-4">Quick Links</h5>
              <Link className="btn btn-link" to="/about">
                About Us
              </Link>
              <Link className="btn btn-link" to="/contact">
                Contact Us
              </Link>
              <Link className="btn btn-link" to="/service">
                Our Services
              </Link>
              <Link className="btn btn-link" to="/about">
                Terms &amp; Condition
              </Link>
              <Link className="btn btn-link" to="/contact">
                Support
              </Link>
            </div>

            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-4">Business Hours</h5>
              {company.businessHours.map((slot) => (
                <div key={slot.days} className="mb-2">
                  <p className="mb-1">{slot.days}</p>
                  <h6 className="text-light">{slot.hours}</h6>
                </div>
              ))}
            </div>

            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-4">Newsletter</h5>
              <p>Stay informed about our latest electrical and industrial projects.</p>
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
                <div className="position-relative w-100">
                  <input
                    id="newsletter-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck="false"
                    className="form-control bg-transparent text-white w-100 py-3 ps-3 pe-5"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary py-2 position-absolute top-0 end-0 mt-2 me-2"
                  >
                    {submitting ? '...' : 'SignUp'}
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

      <div className="container-fluid copyright bg-dark py-4">
        <div className="container text-center">
          <p className="mb-2">
            Copyright &copy;{' '}
            <Link className="fw-semi-bold" to="/">
              {company.shortName}
            </Link>
            , All Right Reserved.
          </p>
          <p className="mb-0">
            Powered By{' '}
            <a
              className="fw-semi-bold"
              href={company.poweredBy.url}
              target="_blank"
              rel="noreferrer"
            >
              {company.poweredBy.name}
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
