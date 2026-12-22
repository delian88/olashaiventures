import Reveal from './Reveal';

export default function AboutSection({ company, capabilities }) {
  return (
    <section className="py-5 my-3">
      <div className="container py-4">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <Reveal variant="left">
              <div className="about-media-grid">
                <div className="about-media-card">
                  <img src={company.brandBanner} alt="Ola Shai Global Services Ltd Brand" />
                </div>
                <div className="about-media-card about-media-card--offset">
                  <img src="/img/electric.jpg" alt="Industrial Electrical Engineering" />
                </div>
                <div className="experience-floating-badge">
                  <span className="display-5 fw-bold d-block lh-1">
                    {company.yearsExperience}+
                  </span>
                  <span className="small fw-semibold">Years Experience</span>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="col-lg-6">
            <Reveal variant="text">
              <span className="section-eyebrow">About Us</span>
              <h2 className="section-heading mb-3">{company.tagline}</h2>
            </Reveal>
            <Reveal variant="text" delay={100}>
              <p className="mb-4">
                Ola Shai Global Services Ltd delivers dependable electrical, power, civil, mechanical,
                and industrial engineering solutions built for safety, precision, and long-term
                performance.
              </p>
            </Reveal>

            <div className="row g-2 mb-4">
              {capabilities.map((item, idx) => (
                <div key={item} className="col-sm-6">
                  <Reveal variant="up" delay={idx * 70}>
                    <div className="capability-pill">
                      <i className="bi bi-check-circle-fill text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  </Reveal>
                </div>
              ))}
            </div>

            <div className="row g-3">
              <div className="col-sm-6">
                <Reveal variant="up" delay={240}>
                  <a href={`mailto:${company.email}`} className="contact-chip">
                    <div className="flex-shrink-0 btn-lg-square bg-primary text-white">
                      <i className="fa fa-envelope-open" aria-hidden="true" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="d-block small text-muted">Email us</span>
                      <span className="fw-bold text-dark small text-truncate d-block">
                        {company.email}
                      </span>
                    </div>
                  </a>
                </Reveal>
              </div>
              <div className="col-sm-6">
                <Reveal variant="up" delay={320}>
                  <a
                    href={`tel:${company.phone.replace(/\s+/g, '')}`}
                    className="contact-chip"
                  >
                    <div className="flex-shrink-0 btn-lg-square bg-primary text-white">
                      <i className="fa fa-phone-alt" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="d-block small text-muted">Call us</span>
                      <span className="fw-bold text-dark small d-block">{company.phone}</span>
                      {company.phoneSecondary && (
                        <span className="fw-bold text-dark small d-block">
                          {company.phoneSecondary}
                        </span>
                      )}
                    </div>
                  </a>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
