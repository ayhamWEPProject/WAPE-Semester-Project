import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="form-card">
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">Back to books</Link>
    </section>
  );
}

export default NotFoundPage;
