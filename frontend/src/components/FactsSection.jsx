export default function FactsSection({ facts }) {
  return (
    <section className="container-fluid facts p-5" aria-label="Company Milestones">
      <div className="container">
        <div className="row g-4">
          {facts.map((fact) => (
            <div key={fact.label} className="col-md-6 col-xl-3">
              <div className="text-center fact-card p-5 h-100">
                <i className={`fa ${fact.icon} fa-3x text-white mb-3`} aria-hidden="true" />
                <p className="display-2 fw-bold text-primary mb-1">{fact.value}</p>
                <span className="fs-5 fw-semi-bold text-white">{fact.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
