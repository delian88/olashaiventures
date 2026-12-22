export default function Topbar({ company }) {
  return (
    <div className="modern-topbar text-white py-2 d-none d-lg-block">
      <div className="container d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-4 text-white-50">
          <a
            href={`mailto:${company.email}`}
            className="text-white-50 d-inline-flex align-items-center gap-2"
          >
            <i className="fa fa-envelope text-primary" aria-hidden="true" />
            <span>{company.email}</span>
          </a>
          <a
            href={`tel:${company.phone.replace(/\s+/g, '')}`}
            className="text-white-50 d-inline-flex align-items-center gap-2"
          >
            <i className="fa fa-phone-alt text-primary" aria-hidden="true" />
            <span>{company.phone}</span>
          </a>
          {company.phoneSecondary && (
            <a
              href={`tel:${company.phoneSecondary.replace(/\s+/g, '')}`}
              className="text-white-50 d-none d-xl-inline-flex align-items-center gap-2"
            >
              <i className="fa fa-phone-alt text-primary" aria-hidden="true" />
              <span>{company.phoneSecondary}</span>
            </a>
          )}
          <span className="d-none d-xxl-inline-flex align-items-center gap-2">
            <i className="fa fa-map-marker-alt text-primary" aria-hidden="true" />
            <span>Victoria Island, Lagos</span>
          </span>
        </div>

        <div className="d-flex align-items-center gap-2">
          <span className="text-white-50 me-1 small">Follow Us:</span>
          <a
            className="topbar-social-link"
            href={company.social.facebook}
            aria-label="Facebook"
          >
            <i className="fab fa-facebook-f" aria-hidden="true" />
          </a>
          <a
            className="topbar-social-link"
            href={company.social.twitter}
            aria-label="Twitter"
          >
            <i className="fab fa-twitter" aria-hidden="true" />
          </a>
          <a
            className="topbar-social-link"
            href={company.social.linkedin}
            aria-label="LinkedIn"
          >
            <i className="fab fa-linkedin-in" aria-hidden="true" />
          </a>
          <a
            className="topbar-social-link"
            href={company.social.instagram}
            aria-label="Instagram"
          >
            <i className="fab fa-instagram" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
