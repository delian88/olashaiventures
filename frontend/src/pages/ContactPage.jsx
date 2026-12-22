import { useRef, useState } from 'react';
import usePageSeo from '../hooks/usePageSeo';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { submitContactForm } from '../services/api';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export default function ContactPage({ siteData }) {
  usePageSeo({
    title: 'Contact Us — Ola Shai Global Services Ltd | Victoria Island, Lagos',
    description:
      'Contact Ola Shai Global Services Ltd at 11b Sapara Williams Close, Off Adeola Odeku, Victoria Island, Lagos, or call +234 903 974 2885 / +234 901 711 9044.',
    path: '/contact',
  });

  const { company } = siteData;
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });
  const formRef = useRef(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFeedback({ type: '', message: '' });
    setErrors({});
    setSubmitting(true);

    try {
      const res = await submitContactForm(form);
      setFeedback({ type: 'success', message: res.message });
      setForm(INITIAL_FORM);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
      if (err.errors) {
        setErrors(err.errors);
        const firstField = Object.keys(err.errors)[0];
        if (firstField && formRef.current) {
          formRef.current.querySelector(`[name="${firstField}"]`)?.focus();
        }
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeader title="Contact" />

      <section className="container-xxl py-5">
        <div className="container">
          <div className="row g-5 justify-content-center mb-5">
            <div className="col-lg-4 col-md-6">
              <Reveal variant="up" delay={0} className="h-100">
                <div className="contact-info-card text-center">
                  <div
                    className="btn-square bg-light rounded-circle mx-auto mb-4"
                    style={{ width: '76px', height: '76px' }}
                  >
                    <i className="fa fa-phone-alt fa-2x text-primary" aria-hidden="true" />
                  </div>
                  <h4 className="mb-3">Phone Number</h4>
                  <p className="mb-2">{company.phone}</p>
                  <p className="mb-4">{company.phoneSecondary || company.phone}</p>
                  <a
                    className="btn btn-primary px-4"
                    href={`tel:${company.phone.replace(/\s+/g, '')}`}
                  >
                    Call Now <i className="fa fa-arrow-right ms-2" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="col-lg-4 col-md-6">
              <Reveal variant="up" delay={100} className="h-100">
                <div className="contact-info-card text-center">
                  <div
                    className="btn-square bg-light rounded-circle mx-auto mb-4"
                    style={{ width: '76px', height: '76px' }}
                  >
                    <i className="fa fa-envelope-open fa-2x text-primary" aria-hidden="true" />
                  </div>
                  <h4 className="mb-3">Email Address</h4>
                  <p className="mb-2">{company.email}</p>
                  <p className="mb-4">{company.supportEmail}</p>
                  <a className="btn btn-primary px-4" href={`mailto:${company.email}`}>
                    Email Now <i className="fa fa-arrow-right ms-2" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="col-lg-4 col-md-6">
              <Reveal variant="up" delay={200} className="h-100">
                <div className="contact-info-card text-center">
                  <div
                    className="btn-square bg-light rounded-circle mx-auto mb-4"
                    style={{ width: '76px', height: '76px' }}
                  >
                    <i className="fa fa-map-marker-alt fa-2x text-primary" aria-hidden="true" />
                  </div>
                  <h4 className="mb-3">Office Address</h4>
                  <p className="mb-4">{company.address}</p>
                  <a
                    className="btn btn-primary px-4"
                    href={company.mapDirectionUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Direction <i className="fa fa-arrow-right ms-2" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="row mb-5">
            <div className="col-12">
              <iframe
                title="Ola Shai Global Services Ltd Office Location"
                className="w-100"
                src="https://www.google.com/maps?q=11b+Sapara+Williams+Close+Off+Adeola+Odeku+Victoria+Island+Lagos&output=embed"
                style={{ minHeight: '420px', border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="row g-5">
            <div className="col-lg-6">
              <p className="fw-medium text-uppercase text-primary mb-2">Contact Us</p>
              <h2 className="display-5 mb-4">
                If You Have Any Queries, Please Feel Free To Contact Us
              </h2>
              <p className="mb-4">
                Reach out to our engineering team for industrial electrical installations,
                power &amp; energy solutions, civil &amp; gas works, or water treatment
                projects.
              </p>

              <div className="row g-4">
                <div className="col-sm-6">
                  <div className="d-flex">
                    <div className="flex-shrink-0 btn-square bg-primary rounded-circle">
                      <i className="fa fa-phone-alt text-white" aria-hidden="true" />
                    </div>
                    <div className="ms-3">
                      <h6>Call Us</h6>
                      <span className="d-block">{company.phone}</span>
                      {company.phoneSecondary && (
                        <span className="d-block">{company.phoneSecondary}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="d-flex">
                    <div className="flex-shrink-0 btn-square bg-primary rounded-circle">
                      <i className="fa fa-envelope text-white" aria-hidden="true" />
                    </div>
                    <div className="ms-3">
                      <h6>Mail Us</h6>
                      <span>{company.email}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="contact-form-panel">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                method="POST"
                aria-labelledby="contact-form-title"
                noValidate
              >
                <span id="contact-form-title" className="visually-hidden">
                  Send a message to Ola Shai Global Services Ltd
                </span>

                <div className="honeypot-field" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="row g-3">
                  <div className="col-md-6">
                    <label htmlFor="contact-name" className="form-label fw-medium">
                      Your Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="contact-name"
                      name="name"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-err' : undefined}
                    />
                    {errors.name && (
                      <div id="contact-name-err" className="text-danger small mt-1">
                        {errors.name}
                      </div>
                    )}
                  </div>

                  <div className="col-md-6">
                    <label htmlFor="contact-email" className="form-label fw-medium">
                      Your Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      id="contact-email"
                      name="email"
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck="false"
                      required
                      value={form.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-err' : undefined}
                    />
                    {errors.email && (
                      <div id="contact-email-err" className="text-danger small mt-1">
                        {errors.email}
                      </div>
                    )}
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-subject" className="form-label fw-medium">
                      Subject <span aria-hidden="true">*</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      id="contact-subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-err' : undefined}
                    />
                    {errors.subject && (
                      <div id="contact-subject-err" className="text-danger small mt-1">
                        {errors.subject}
                      </div>
                    )}
                  </div>

                  <div className="col-12">
                    <label htmlFor="contact-message" className="form-label fw-medium">
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      className="form-control"
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-err' : undefined}
                    />
                    {errors.message && (
                      <div id="contact-message-err" className="text-danger small mt-1">
                        {errors.message}
                      </div>
                    )}
                  </div>

                  {feedback.message && (
                    <div className="col-12">
                      <div
                        role="status"
                        aria-live="polite"
                        className={`alert mb-0 ${
                          feedback.type === 'success' ? 'alert-success' : 'alert-danger'
                        }`}
                      >
                        {feedback.message}
                      </div>
                    </div>
                  )}

                  <div className="col-12">
                    <button
                      className="btn btn-primary py-3 px-5"
                      type="submit"
                      disabled={submitting}
                    >
                      {submitting ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </div>
              </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
