import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="app-container not-found-page">
      <p className="not-found-code">404</p>
      <h1 className="not-found-title">Page not found</h1>
      <p className="not-found-text">
        The page you are looking for doesn&apos;t exist or has been moved.
      </p>
      <Link to="/" className="btn-home">
        ← Back to Dashboard
      </Link>
    </main>
  );
}

export default NotFound;
