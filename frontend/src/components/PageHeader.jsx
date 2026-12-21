import { Link } from 'react-router-dom';

export default function PageHeader({ title }) {
  return (
    <div className="container-fluid page-header mb-5">
      <div className="container py-3">
        <h1 className="display-4 fw-bold text-white mb-3 hero-text-enter">{title}</h1>
        <nav aria-label="breadcrumb" className="hero-text-enter--delay-1">
          <ol className="breadcrumb mb-0">
            <li className="breadcrumb-item">
              <Link to="/">Home</Link>
            </li>
            <li className="breadcrumb-item active text-white" aria-current="page">
              {title}
            </li>
          </ol>
        </nav>
      </div>
    </div>
  );
}
