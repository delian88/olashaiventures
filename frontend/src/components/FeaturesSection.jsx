import Reveal from './Reveal';

export default function FeaturesSection({ features, onOpenVideo }) {
  return (
    <section className="py-5 my-3">
      <div className="container py-4">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <Reveal variant="left">
              <div className="feature-showcase-card" style={{ perspective: '1000px' }}>
                <img
                  className="img-fluid w-100 logo-flip"
                  src="/img/ola-shai-one.png"
                  alt="Ola Shai Global Services Ltd Industrial Emblem"
                  style={{ maxHeight: '360px', objectFit: 'contain' }}
                />
                <button
                  type="button"
                  className="btn-play-modern"
                  aria-label="Play company overview"
                  onClick={onOpenVideo}
                >
                  <i className="bi bi-play-fill fs-5" aria-hidden="true" />
                  <span>Company Overview</span>
                </button>
              </div>
            </Reveal>
          </div>

          <div className="col-lg-6">
            <Reveal variant="text">
              <span className="section-eyebrow">Why Choose Us</span>
              <h2 className="section-heading mb-4">
                Few Reasons Why Clients Trust Ola Shai Global Services Ltd
              </h2>
            </Reveal>

            <div className="d-flex flex-column gap-3">
              {features.map((feature, index) => (
                <Reveal key={feature.title} variant="right" delay={index * 110}>
                  <div className="feature-row-card">
                    <div className="feature-icon-box">
                      <span className="fw-bold">0{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="h5 mb-1">{feature.title}</h4>
                      <p className="mb-0 small">{feature.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
