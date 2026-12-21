import { useEffect, useRef, useState } from 'react';
import { submitQuoteRequest } from '../services/api';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  service: 'Power & Energy Engineering',
  details: '',
  website: '',
};

export default function QuoteModal({ open, onClose, services }) {
  const dialogRef = useRef(null);
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Light-dismiss fallback for browsers without native dialog closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const outside = (e) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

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
      const res = await submitQuoteRequest(form);
      setFeedback({ type: 'success', message: res.message });
      setForm(INITIAL_FORM);
    } catch (err) {
      setFeedback({ type: 'error', message: err.message });
      if (err.errors) {
        setErrors(err.errors);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="site-dialog"
      aria-labelledby="quote-dialog-title"
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = '';
        }
        onClose();
      }}
      {...{ closedby: 'any' }}
    >
      <div className="p-4 p-md-5">
        <div className="d-flex justify-content-between align-items-start mb-4">
          <div>
            <p className="fw-medium text-uppercase text-primary mb-1">
              Free Consultation
            </p>
            <h1 id="quote-dialog-title" className="h3 mb-0">
              Request A Project Quote
            </h1>
          </div>
          <button
            type="button"
            className="btn-close"
            aria-label="Close quote modal"
            onClick={() => dialogRef.current?.close()}
          />
        </div>

        <form onSubmit={handleSubmit} method="POST" noValidate>
          <div className="honeypot-field" aria-hidden="true">
            <label htmlFor="quote-website">Website</label>
            <input
              id="quote-website"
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
              <label htmlFor="quote-name" className="form-label fw-medium">
                Full Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="quote-name"
                name="name"
                type="text"
                className="form-control"
                autoComplete="name"
                required
                autoFocus
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'quote-name-err' : undefined}
              />
              {errors.name && (
                <div id="quote-name-err" className="text-danger small mt-1">
                  {errors.name}
                </div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="quote-email" className="form-label fw-medium">
                Email Address <span aria-hidden="true">*</span>
              </label>
              <input
                id="quote-email"
                name="email"
                type="email"
                className="form-control"
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck="false"
                required
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'quote-email-err' : undefined}
              />
              {errors.email && (
                <div id="quote-email-err" className="text-danger small mt-1">
                  {errors.email}
                </div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="quote-phone" className="form-label fw-medium">
                Phone Number <span aria-hidden="true">*</span>
              </label>
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                className="form-control"
                autoComplete="tel"
                required
                value={form.phone}
                onChange={handleChange}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'quote-phone-err' : undefined}
              />
              {errors.phone && (
                <div id="quote-phone-err" className="text-danger small mt-1">
                  {errors.phone}
                </div>
              )}
            </div>

            <div className="col-md-6">
              <label htmlFor="quote-service" className="form-label fw-medium">
                Engineering Service <span aria-hidden="true">*</span>
              </label>
              <select
                id="quote-service"
                name="service"
                className="form-select"
                value={form.service}
                onChange={handleChange}
                required
              >
                {services.map((svc) => (
                  <option key={svc.id} value={svc.title}>
                    {svc.title}
                  </option>
                ))}
                <option value="Electrical & Industrial Consultation">
                  Electrical &amp; Industrial Consultation
                </option>
              </select>
            </div>

            <div className="col-12">
              <label htmlFor="quote-details" className="form-label fw-medium">
                Project Details <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="quote-details"
                name="details"
                rows={4}
                className="form-control"
                required
                value={form.details}
                onChange={handleChange}
                aria-invalid={Boolean(errors.details)}
                aria-describedby={errors.details ? 'quote-details-err' : undefined}
              />
              {errors.details && (
                <div id="quote-details-err" className="text-danger small mt-1">
                  {errors.details}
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

            <div className="col-12 d-flex justify-content-end gap-2 pt-2">
              <button
                type="button"
                className="btn btn-outline-secondary px-4"
                onClick={() => dialogRef.current?.close()}
              >
                Close
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary px-4"
              >
                {submitting ? 'Submitting...' : 'Submit Quote Request'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </dialog>
  );
}
