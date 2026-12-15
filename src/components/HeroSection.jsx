import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="hero__overlay" />
      <div className="container hero__content">
        <p className="eyebrow eyebrow--light">Helicopters · Private jets · Pilgrimage flights</p>
        <h1>Skip the road.<br />Arrive in style.</h1>
        <p className="hero__text">
          From a sunrise joy ride to a private jet charter, we plan the flight
          and handle the details, so you only have to show up.
        </p>
        <div className="hero__actions">
          <Link to="/enquiry" className="btn btn--gold">Book Now</Link>
          <Link to="/services" className="btn btn--ghost">Explore Services</Link>
        </div>
      </div>
    </section>
  );
}