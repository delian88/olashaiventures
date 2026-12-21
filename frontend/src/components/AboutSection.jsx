export default function AboutSection({ company, capabilities }) {
  return (
    <section className="container-xxl py-5">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-6">
            <div className="row gx-3 h-100">
              <div className="col-6 align-self-start">
                <img
                  className="img-fluid w-100"
                  src={company.brandBanner}
                  alt="Ola-Shai Ventures Brand"
                />
              </div>
              <div className="col-6 align-self-end">
                <img
                  className="img-fluid w-100"
                  src="/img/electric.jpg"
                  alt="Industrial Electrical Engineering"
                />
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <p className="fw-medium text-uppercase text-primary mb-2">About Us</p>
            <h2 className="display-5 mb-4">{company.tagline}</h2>
            <p className="mb-4">
              Ola-Shai Ventures delivers dependable electrical, power, civil, mechanical,
              and industrial engineering solutions built for safety, precision, and long-term
              performance.
            </p>

            <div className="d-flex flex-column flex-sm-row align-items-sm-center mb-4 gap-4">
              <div className="flex-shrink-0 bg-primary p-4 text-center">
                <span className="display-2 fw-bold text-dark d-block">
                  {company.yearsExperience}
                </span>
                <h5 className="text-white mb-0">Years of</h5>
                <h5 className="text-white mb-0">Experience</h5>
              </div>
              <div>
                {capabilities.map((item, idx) => (
                  <p
                    key={item}
                    className={idx === capabilities.length - 1 ? 'mb-0' : 'mb-2'}
                  >
                    <i className="fa fa-check text-primary me-2" aria-hidden="true" />
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div className="row pt-2 g-3">
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
                    <i className="fa fa-envelope-open text-white" aria-hidden="true" />
                  </div>
                  <div className="ms-3">
                    <p className="mb-1">Email us</p>
                    <h6 className="mb-0">{company.email}</h6>
                  </div>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
                    <i className="fa fa-phone-alt text-white" aria-hidden="true" />
                  </div>
                  <div className="ms-3">
                    <p className="mb-1">Call us</p>
                    <h6 className="mb-0">{company.phone}</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
