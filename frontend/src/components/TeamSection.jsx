export default function TeamSection({ team }) {
  return (
    <section className="container-xxl py-5">
      <div className="container">
        <div className="text-center mx-auto" style={{ maxWidth: '600px' }}>
          <p className="fw-medium text-uppercase text-primary mb-2">Our Team</p>
          <h2 className="display-5 mb-5">Dedicated Team Members</h2>
        </div>

        <div className="row g-4">
          {team.map((member) => (
            <div key={member.id} className="col-lg-4 col-md-6">
              <div className="team-item">
                <img className="team-photo" src={member.image} alt={member.name} />
                <div className="d-flex">
                  <div
                    className="flex-shrink-0 btn-square bg-primary"
                    style={{ width: '90px', height: '90px' }}
                    aria-hidden="true"
                  >
                    <i className="fa fa-2x fa-share text-white" />
                  </div>
                  <div
                    className="position-relative overflow-hidden bg-light d-flex flex-column justify-content-center w-100 ps-4"
                    style={{ height: '90px' }}
                  >
                    <h5 className="mb-1">{member.name}</h5>
                    <span className="text-primary">{member.role}</span>
                    <div className="team-social">
                      <a
                        className="btn btn-square btn-dark rounded-circle mx-1"
                        href={member.social.facebook}
                        aria-label={`${member.name} on Facebook`}
                      >
                        <i className="fab fa-facebook-f" aria-hidden="true" />
                      </a>
                      <a
                        className="btn btn-square btn-dark rounded-circle mx-1"
                        href={member.social.twitter}
                        aria-label={`${member.name} on Twitter`}
                      >
                        <i className="fab fa-twitter" aria-hidden="true" />
                      </a>
                      <a
                        className="btn btn-square btn-dark rounded-circle mx-1"
                        href={member.social.instagram}
                        aria-label={`${member.name} on Instagram`}
                      >
                        <i className="fab fa-instagram" aria-hidden="true" />
                      </a>
                    </div>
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
