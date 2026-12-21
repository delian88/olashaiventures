import { Link } from 'react-router-dom';

export default function ServicesSection({ services }) {
  return (
    <section className="container-xxl py-5">
      <div className="container">
        <div className="text-center mx-auto pb-4" style={{ maxWidth: '600px' }}>
          <p className="fw-medium text-uppercase text-primary mb-2">Our Services</p>
          <h2 className="display-5 mb-4">We Provide Best Industrial Services</h2>
        </div>

        <div className="row gy-5 gx-4">
          {services.map((service) => (
            <div key={service.id} className="col-md-6 col-lg-4">
              <div className="service-item">
                <img className="img-fluid" src={service.image} alt={service.title} />
                <div className="service-img">
                  <img className="img-fluid" src={service.image} alt="" aria-hidden="true" />
                </div>
                <div className="service-detail">
                  <div className="service-title">
                    <hr className="w-25" />
                    <h3 className="mb-0">{service.title}</h3>
                    <hr className="w-25" />
                  </div>
                  <div className="service-text">
                    <p className="text-white mb-0">{service.description}</p>
                  </div>
                </div>
                <Link className="btn btn-light" to="/service">
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
