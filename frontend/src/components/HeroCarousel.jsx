import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function HeroCarousel({ slides }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeIndex] || slides[0];
  if (!current) return null;

  const isLogoSlide = current.image.includes('ola-shai-one');

  return (
    <section className="container-fluid px-0 mb-5 hero-carousel" aria-label="Featured Highlights">
      <div className="hero-slide">
        <img
          src={current.image}
          alt={current.title}
          className={`hero-slide-img ${isLogoSlide ? 'hero-slide-img--logo' : ''}`}
        />
        <div className="hero-caption">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-10 text-start">
                <p className="fs-5 fw-medium text-primary text-uppercase mb-3">
                  {current.eyebrow}
                </p>
                <h1 className="display-1 text-white mb-4 mb-md-5">{current.title}</h1>
                <Link to={current.ctaLink || '/about'} className="btn btn-primary py-3 px-5">
                  {current.ctaLabel || 'Explore More'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            className="hero-control hero-control--prev"
            aria-label="Previous slide"
            onClick={() =>
              setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
            }
          >
            <i className="bi bi-chevron-left" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="hero-control hero-control--next"
            aria-label="Next slide"
            onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
          >
            <i className="bi bi-chevron-right" aria-hidden="true" />
          </button>

          <div className="hero-dots" role="tablist" aria-label="Slide navigation">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Go to slide ${idx + 1}`}
                className={`hero-dot ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
