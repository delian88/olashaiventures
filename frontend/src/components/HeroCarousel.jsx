import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeroVideoBackground from './HeroVideoBackground';

export default function HeroCarousel({ slides, onOpenQuote }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex] || slides[0];
  if (!current) return null;

  const isLogoSlide = current.image.includes('ola-shai-one');

  return (
    <section className="hero-modern" aria-label="Featured Highlights">
      <HeroVideoBackground />

      <div className="container hero-content-wrap">
        <div className="row align-items-center g-5">
          <div className="col-lg-7" key={`hero-text-${current.id}`}>
            <span className="section-eyebrow section-eyebrow--dark hero-text-enter">
              <i className="bi bi-lightning-charge-fill" aria-hidden="true" />
              {current.eyebrow}
            </span>

            <h1 className="hero-title mb-4 hero-text-enter--delay-1">
              {current.title}
            </h1>

            <p className="hero-lead mb-4 hero-text-enter--delay-2">
              Trusted electrical, power &amp; energy, civil, gas, and industrial
              engineering partner delivering safe, compliant, on-time execution across
              Lagos and Nigeria.
            </p>

            <div className="d-flex flex-wrap gap-3 hero-text-enter--delay-2">
              <Link
                to={current.ctaLink || '/service'}
                className="btn btn-primary px-4 py-3 d-inline-flex align-items-center gap-2"
              >
                <span>{current.ctaLabel || 'Explore More'}</span>
                <i className="bi bi-arrow-right" aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="btn btn-outline-light px-4 py-3"
                onClick={onOpenQuote}
              >
                Request A Quote
              </button>
            </div>

            {slides.length > 1 && (
              <div className="hero-controls-bar">
                <button
                  type="button"
                  className="hero-nav-btn"
                  aria-label="Previous slide"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
                  }
                >
                  <i className="bi bi-chevron-left" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="hero-nav-btn"
                  aria-label="Next slide"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
                >
                  <i className="bi bi-chevron-right" aria-hidden="true" />
                </button>
                <div className="d-flex align-items-center gap-2 ms-2" role="tablist">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIndex}
                      aria-label={`Slide ${idx + 1}`}
                      className={`hero-dot ${idx === activeIndex ? 'is-active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="col-lg-5" key={`hero-visual-${current.id}`}>
            <div className="hero-visual-card hero-visual-enter">
              <div
                className={`hero-visual-inner ${
                  isLogoSlide ? 'hero-visual-inner--logo' : ''
                }`}
              >
                <img src={current.image} alt={current.title} />
              </div>
              <div className="d-flex justify-content-between align-items-center text-white pt-3 px-1">
                <div>
                  <div className="fw-bold small">20+ Years Experience</div>
                  <div className="text-white-50 small">1,839+ Completed Projects</div>
                </div>
                <span className="badge rounded-pill bg-primary px-3 py-2">
                  24/7 Support
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
