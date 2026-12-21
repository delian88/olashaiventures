export default function AboutSection({ company, capabilities }) {
  return (
    <section className="py-5 my-3">
      <div className="container py-4">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <div className="about-media-grid">
              <div className="about-media-card">
                <img src={company.brandBanner} alt="Ola-Shai Ventures Brand" />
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
          </div>

          <div className="col-lg-6">
            <span className="section-eyebrow">About Us</span>
            <h2 className="section-heading mb-3">{company.tagline}</h2>
            <p className="mb-4">
              Ola-Shai Ventures delivers dependable electrical, power, civil, mechanical,
              and industrial engineering solutions built for safety, precision, and long-term
              performance.
            </p>

            <div className="row g-2 mb-4">
              {capabilities.map((item) => (
                <div key={item} className="col-sm-6">
                  <div className="capability-pill">
                    <i className="bi bi-check-circle-fill text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="row g-3">
              <div className="col-sm-6">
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
              </div>
              <div className="col-sm-6">
                <a
                  href={`tel:${company.phone.replace(/\s+/g, '')}`}
                  className="contact-chip"
                >
                  <div className="flex-shrink-0 btn-lg-square bg-primary text-white">
                    <i className="fa fa-phone-alt" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="d-block small text-muted">Call us</span>
                    <span className="fw-bold text-dark small">{company.phone}</span>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
