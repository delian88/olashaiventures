export default function TeamSection({ team }) {
  return (
    <section className="py-5 my-3">
      <div className="container py-4">
        <div className="text-center mx-auto mb-5" style={{ maxWidth: '600px' }}>
          <span className="section-eyebrow">Our Team</span>
          <h2 className="section-heading mb-0">Dedicated Team Members</h2>
        </div>

        <div className="row g-4">
          {team.map((member) => (
            <div key={member.id} className="col-lg-4 col-md-6">
              <div className="team-card-modern h-100">
                <div className="team-photo-wrap">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="p-4 d-flex justify-content-between align-items-center">
                  <div>
                    <h3 className="h5 mb-1">{member.name}</h3>
                    <span className="text-primary fw-semibold small">{member.role}</span>
                  </div>
                  <div className="d-flex gap-2">
                    <a
                      className="btn btn-light btn-square"
                      href={member.social.facebook}
                      aria-label={`${member.name} on Facebook`}
                    >
                      <i className="fab fa-facebook-f text-dark" aria-hidden="true" />
                    </a>
                    <a
                      className="btn btn-light btn-square"
                      href={member.social.twitter}
                      aria-label={`${member.name} on Twitter`}
                    >
                      <i className="fab fa-twitter text-dark" aria-hidden="true" />
                    </a>
                    <a
                      className="btn btn-light btn-square"
                      href={member.social.instagram}
                      aria-label={`${member.name} on Instagram`}
                    >
                      <i className="fab fa-instagram text-dark" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
