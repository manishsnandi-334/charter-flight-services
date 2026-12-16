import { Link } from "react-router-dom";
import services from "../data/services";
import { reasons } from "../data/homeContent";
import { vision, mission, commitments } from "../data/aboutContent";
import usePageTitle from "../hooks/usePageTitle";



export default function About() {
  usePageTitle("About Us");
  const active = services.filter((s) => s.isActive);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="eyebrow">About us</p>
          <h1>Who we are</h1>
          <p>We plan helicopter and private aircraft flights for travel, worship and celebration.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-split">
          <div className="about-split__img">
            <img src="/images/about.jpg" alt="Our team preparing for a flight" />
          </div>
          <div>
            <p className="eyebrow">Our story</p>
            <h2>One team, every kind of flight</h2>
            <p className="about-split__lead">
              Charter Flight Services began with a simple idea: booking a
              helicopter should be as easy as booking a train. Today we arrange
              joy rides, pilgrimage trips, weddings, flower showering and private
              jet charters, all through a single enquiry.
            </p>
            <p className="about-split__lead">
              We do not own a fleet. We work with certified operators and choose
              the right aircraft for your plan, so you get honest options instead
              of whatever happens to be available.
            </p>
            <Link to="/enquiry" className="btn btn--gold">Start an enquiry</Link>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container vm-grid">
          <div className="vm-card">
            <p className="eyebrow">Vision</p>
            <h3>Where we are heading</h3>
            <p>{vision}</p>
          </div>
          <div className="vm-card">
            <p className="eyebrow">Mission</p>
            <h3>How we work</h3>
            <p>{mission}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">What we offer</p>
            <h2>Our services at a glance</h2>
          </div>
          <div className="svc-links">
            {active.map((s) => (
              <Link key={s.id} to={`/services/${s.slug}`} className="svc-links__item">
                <strong>{s.title}</strong>
                <span>{s.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section safety">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow eyebrow--light">Safety and operations</p>
            <h2>Our commitment on every flight</h2>
          </div>
          <div className="safety__list">
            {commitments.map((c, i) => (
              <div key={c.id}>
                <span className="safety__num">0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Why choose us</p>
            <h2>What you can expect</h2>
          </div>
          <div className="reason-grid">
            {reasons.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.id} className="reason">
                  <Icon size={26} />
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div>
            <h2>Have a flight in mind?</h2>
            <p>Tell us the date and destination. We will take it from there.</p>
          </div>
          <Link to="/enquiry" className="btn btn--gold">Enquire Now</Link>
        </div>
      </section>
    </>
  );
}
