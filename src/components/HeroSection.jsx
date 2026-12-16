import { Link } from "react-router-dom";
import { FiNavigation, FiClock, FiUsers } from "react-icons/fi";
import Tilt from "./Tilt";
import useParallax from "../hooks/useParallax";

export default function HeroSection() {
  const ref = useParallax();

  return (
    <section className="hero" ref={ref}>
      <div className="hero__bg"><div className="hero__bg-img" /></div>
      <div className="hero__overlay" />

      <div className="container hero__content">
        <div className="hero__copy">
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

        <Tilt max={9} className="hero__tilt">
          <aside className="flight-card">
            <p className="flight-card__label">Popular route</p>
            <h3>Pune <FiNavigation /> Shirdi</h3>
            <ul>
              <li><FiClock /> About 40 minutes</li>
              <li><FiUsers /> Up to 5 passengers</li>
            </ul>
            <Link to="/enquiry?service=shirdi-darshan" className="flight-card__link">
              Enquire for this route →
            </Link>
          </aside>
        </Tilt>
      </div>
    </section>
  );
}