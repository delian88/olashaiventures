import { Link } from 'react-router-dom';
import Reveal from './Reveal';

export default function ServicesSection({ services }) {
  return (
    <section className="py-5 bg-light">
      <div className="container py-4">
        <Reveal variant="text" className="text-center mx-auto mb-5" >
          <div className="mx-auto" style={{ maxWidth: '640px' }}>
            <span className="section-eyebrow">Our Services</span>
            <h2 className="section-heading mb-3">
              We Provide Best Industrial Engineering Services
            </h2>
            <p className="mb-0">
              Comprehensive electrical, civil, gas, power, and water engineering built to
              modern safety and performance standards.
            </p>
          </div>
        </Reveal>

        <div className="row g-4">
          {services.map((service, idx) => (
            <div key={service.id} className="col-md-6 col-lg-4">
              <Reveal variant="up" delay={idx * 120} className="h-100">
                <article className="service-card-modern">
                  <div className="service-card-media">
                    <img src={service.image} alt={service.title} />
                  </div>
                  <div className="service-card-body">
                    <span className="text-primary fw-bold small mb-2">
                      0{idx + 1} / ENGINEERING
                    </span>
                    <h3 className="h4 mb-3">{service.title}</h3>
                    <p className="mb-4 flex-grow-1">{service.description}</p>
                    <Link
                      className="fw-bold d-inline-flex align-items-center gap-2 text-primary"
                      to="/service"
                    >
                      <span>Explore Service</span>
                      <i className="bi bi-arrow-right" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
