import { useState } from 'react';

export default function TestimonialsSection({ testimonials }) {
  const [active, setActive] = useState(0);
  const current = testimonials[active] || testimonials[0];
  if (!current) return null;

  return (
    <section className="container-xxl py-5">
      <div className="container">
        <div className="text-center mx-auto" style={{ maxWidth: '600px' }}>
          <p className="fw-medium text-uppercase text-primary mb-2">Testimonial</p>
          <h2 className="display-5 mb-5">What Our Clients Say!</h2>
        </div>

        <div className="testimonial-card text-center">
          <div className="testimonial-avatar-wrap">
            <img
              className="testimonial-avatar"
              src={current.image}
              alt={current.name}
            />
            <div className="btn-square bg-primary rounded-circle testimonial-quote-badge">
              <i className="fa fa-quote-left text-white" aria-hidden="true" />
            </div>
          </div>

          <div className="testimonial-box p-4 p-md-5 mb-4">
            <p className="mb-3">&ldquo;{current.quote}&rdquo;</p>
            <h5 className="mb-1">{current.name}</h5>
            <span className="fst-italic">{current.role}</span>
          </div>

          <div className="d-flex justify-content-center align-items-center gap-3">
            <button
              type="button"
              className="btn btn-outline-primary btn-square rounded-circle"
              aria-label="Previous testimonial"
              onClick={() =>
                setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)
              }
            >
              <i className="bi bi-arrow-left" aria-hidden="true" />
            </button>
            <span className="small text-muted">
              {active + 1} / {testimonials.length}
            </span>
            <button
              type="button"
              className="btn btn-outline-primary btn-square rounded-circle"
              aria-label="Next testimonial"
              onClick={() => setActive((prev) => (prev + 1) % testimonials.length)}
            >
              <i className="bi bi-arrow-right" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
