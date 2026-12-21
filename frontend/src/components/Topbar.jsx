export default function Topbar({ company }) {
  return (
    <div className="container-fluid bg-dark px-0">
      <div className="row g-0 d-none d-lg-flex">
        <div className="col-lg-6 ps-5 text-start">
          <div className="h-100 d-inline-flex align-items-center text-white">
            <span>Follow Us:</span>
            <a
              className="btn btn-link text-light"
              href={company.social.facebook}
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f" aria-hidden="true" />
            </a>
            <a
              className="btn btn-link text-light"
              href={company.social.twitter}
              aria-label="Twitter"
            >
              <i className="fab fa-twitter" aria-hidden="true" />
            </a>
            <a
              className="btn btn-link text-light"
              href={company.social.linkedin}
              aria-label="LinkedIn"
            >
              <i className="fab fa-linkedin-in" aria-hidden="true" />
            </a>
            <a
              className="btn btn-link text-light"
              href={company.social.instagram}
              aria-label="Instagram"
            >
              <i className="fab fa-instagram" aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="col-lg-6 text-end">
          <div className="h-100 topbar-right d-inline-flex align-items-center text-white py-2 px-5">
            <span className="fs-5 fw-bold me-2">
              <i className="fa fa-phone-alt me-2" aria-hidden="true" />
              Call Us:
            </span>
            <a
              href={`tel:${company.phone.replace(/\s+/g, '')}`}
              className="fs-5 fw-bold text-white"
            >
              {company.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
