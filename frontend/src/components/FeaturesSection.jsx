export default function FeaturesSection({ features, onOpenVideo }) {
  return (
    <section className="container-xxl py-5">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <div className="position-relative me-lg-4 bg-light p-4">
              <img
                className="img-fluid w-100"
                src="/img/ola-shai-one.png"
                alt="Ola-Shai Ventures Industrial Emblem"
              />
              <span
                className="position-absolute top-50 start-100 translate-middle bg-white rounded-circle d-none d-lg-block"
                style={{ width: '120px', height: '120px' }}
                aria-hidden="true"
              />
              <button
                type="button"
                className="btn-play"
                aria-label="Play company overview"
                onClick={onOpenVideo}
              >
                <span />
              </button>
            </div>
          </div>

          <div className="col-lg-6">
            <p className="fw-medium text-uppercase text-primary mb-2">Why Choosing Us!</p>
            <h2 className="display-5 mb-4">Few Reasons Why People Choosing Us!</h2>
            <div className="row gy-4">
              {features.map((feature) => (
                <div key={feature.title} className="col-12">
                  <div className="d-flex">
                    <div className="flex-shrink-0 btn-lg-square rounded-circle bg-primary">
                      <i className="fa fa-check text-white" aria-hidden="true" />
                    </div>
                    <div className="ms-4">
                      <h4>{feature.title}</h4>
                      <span>{feature.description}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
