import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center", maxWidth: 560 }}>
        <p className="eyebrow">Error 404</p>
        <h1>Page not found</h1>
        <p style={{ margin: "1rem 0 2rem", color: "var(--muted)" }}>
          The page you are looking for does not exist or has moved.
        </p>
        <Link to="/" className="btn btn--gold">Back to Home</Link>
      </div>
    </section>
  );
}