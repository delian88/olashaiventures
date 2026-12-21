import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ProjectsSection({ projects }) {
  const [startIdx, setStartIdx] = useState(0);
  const visibleCount = 3;

  const visibleProjects = [];
  for (let i = 0; i < Math.min(visibleCount, projects.length); i += 1) {
    visibleProjects.push(projects[(startIdx + i) % projects.length]);
  }

  return (
    <section className="container-fluid projects-section py-5 my-5">
      <div className="container">
        <div className="text-center mx-auto mt-3" style={{ maxWidth: '600px' }}>
          <p className="fw-medium text-uppercase text-primary mb-2">Our Projects</p>
          <h2 className="display-5 text-white mb-5">See What We Have Completed Recently</h2>
        </div>

        <div className="row g-4">
          {visibleProjects.map((project) => (
            <div key={project.id} className="col-md-6 col-lg-4">
              <Link className="project-card" to="/service">
                <img src={project.image} alt={project.title} />
                <div className="project-card-title">
                  <h5 className="text-primary mb-0 position-relative">{project.title}</h5>
                </div>
              </Link>
            </div>
          ))}
        </div>

        {projects.length > visibleCount && (
          <div className="d-flex justify-content-center gap-3 mt-4">
            <button
              type="button"
              className="btn btn-primary btn-lg-square rounded-circle"
              aria-label="Previous projects"
              onClick={() =>
                setStartIdx((prev) => (prev - 1 + projects.length) % projects.length)
              }
            >
              <i className="bi bi-chevron-left" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-primary btn-lg-square rounded-circle"
              aria-label="Next projects"
              onClick={() => setStartIdx((prev) => (prev + 1) % projects.length)}
            >
              <i className="bi bi-chevron-right" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
