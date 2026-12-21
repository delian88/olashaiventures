import { useState } from 'react';
import Reveal from './Reveal';

export default function TestimonialsSection({ testimonials }) {
  const [active, setActive] = useState(0);
  const current = testimonials[active] || testimonials[0];
  if (!current) return null;

  return (
    <section className="py-5 bg-light">
      <div className="container py-4">
        <Reveal variant="text" className="text-center mx-auto mb-5">
          <div className="mx-auto" style={{ maxWidth: '600px' }}>
            <span className="section-eyebrow">Testimonials</span>
            <h2 className="section-heading mb-0">What Our Clients Say!</h2>
          </div>
        </Reveal>

        <Reveal variant="up">
          <div className="testimonial-modern-box">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div className="text-primary" aria-label="5 out of 5 stars">
                <i className="bi bi-star-fill me-1" aria-hidden="true" />
                <i className="bi bi-star-fill me-1" aria-hidden="true" />
                <i className="bi bi-star-fill me-1" aria-hidden="true" />
                <i className="bi bi-star-fill me-1" aria-hidden="true" />
                <i className="bi bi-star-fill" aria-hidden="true" />
              </div>
              <i
                className="fa fa-quote-right fa-2x text-primary opacity-25"
                aria-hidden="true"
              />
            </div>

            <div key={current.id} className="testimonial-swap">
              <p className="fs-5 text-dark mb-4 lh-base">&ldquo;{current.quote}&rdquo;</p>

              <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pt-3 border-top">
                <div className="d-flex align-items-center gap-3">
                  <img
                    className="testimonial-avatar"
                    src={current.image}
                    alt={current.name}
                  />
                  <div>
                    <h5 className="mb-0">{current.name}</h5>
                    <span className="small text-muted">{current.role}</span>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="btn btn-light btn-square"
                    aria-label="Previous testimonial"
                    onClick={() =>
                      setActive(
                        (prev) => (prev - 1 + testimonials.length) % testimonials.length
                      )
                    }
                  >
                    <i className="bi bi-arrow-left" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-square"
                    aria-label="Next testimonial"
                    onClick={() => setActive((prev) => (prev + 1) % testimonials.length)}
                  >
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
