export default function FactsSection({ facts }) {
  return (
    <section className="facts-modern my-4" aria-label="Company Milestones">
      <div className="container">
        <div className="row g-4">
          {facts.map((fact) => (
            <div key={fact.label} className="col-sm-6 col-xl-3">
              <div className="fact-glass-card h-100">
                <div className="fact-icon-wrap">
                  <i className={`fa ${fact.icon}`} aria-hidden="true" />
                </div>
                <p className="display-5 fw-bold text-white mb-1">
                  {fact.value.toLocaleString()}+
                </p>
                <span className="text-white-50 fw-medium">{fact.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
