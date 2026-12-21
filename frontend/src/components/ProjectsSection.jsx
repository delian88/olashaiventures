import { useState } from 'react';
import { Link } from 'react-router-dom';
import Reveal from './Reveal';

export default function ProjectsSection({ projects }) {
  const [startIdx, setStartIdx] = useState(0);
  const visibleCount = 3;

  const visibleProjects = [];
  for (let i = 0; i < Math.min(visibleCount, projects.length); i += 1) {
    visibleProjects.push(projects[(startIdx + i) % projects.length]);
  }

  return (
    <section className="projects-section">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-5 gap-3">
          <Reveal variant="text">
            <div style={{ maxWidth: '580px' }}>
              <span className="section-eyebrow section-eyebrow--dark">Our Projects</span>
              <h2 className="section-heading text-white mb-0">
                See What We Have Completed Recently
              </h2>
            </div>
          </Reveal>

          {projects.length > visibleCount && (
            <div className="d-flex gap-2">
              <button
                type="button"
                className="hero-nav-btn"
                aria-label="Previous projects"
                onClick={() =>
                  setStartIdx((prev) => (prev - 1 + projects.length) % projects.length)
                }
              >
                <i className="bi bi-chevron-left" aria-hidden="true" />
              </button>
              <button
                type="button"
                className="hero-nav-btn"
                aria-label="Next projects"
                onClick={() => setStartIdx((prev) => (prev + 1) % projects.length)}
              >
                <i className="bi bi-chevron-right" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div className="row g-4">
          {visibleProjects.map((project, idx) => (
            <div key={`${startIdx}-${project.id}`} className="col-md-6 col-lg-4">
              <Reveal variant="zoom" delay={idx * 100}>
                <Link className="project-card-modern" to="/service">
                  <img src={project.image} alt={project.title} />
                  <div className="project-card-overlay">
                    <span className="small text-primary fw-bold text-uppercase mb-1">
                      Completed Project
                    </span>
                    <h3 className="h4 text-white mb-0">{project.title}</h3>
                  </div>
                </Link>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
