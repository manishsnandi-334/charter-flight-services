import { Link } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import HeroSection from "../components/HeroSection";
import ServiceList from "../components/ServiceList";
import DestinationCard from "../components/DestinationCard";
import TestimonialCard from "../components/TestimonialCard";
import Reveal from "../components/Reveal";
import destinations from "../data/destinations";
import testimonials from "../data/testimonials";
import { reasons, promos, stats } from "../data/homeContent";
import usePageTitle from "../hooks/usePageTitle";

const highlights = [
  "Joy rides, pilgrimage flights and private charters in one place",
  "Packages planned around your date, group size and location",
  "A single enquiry form, with a reply from a real person",
];

export default function Home() {
  usePageTitle("");
  const featured = destinations.filter((d) => d.featured);

  return (
    <>
      <HeroSection />

      {/* Stats strip */}
      <section className="container stats">
        {stats.map((s) => (
          <div key={s.id} className="stats__item">
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>

      {/* About */}
      <section className="section">
        <div className="container about-split">
          <div className="about-split__img">
            <img src="/images/about.jpg" alt="Our pilot preparing for a flight" />
          </div>
          <div>
            <p className="eyebrow">About us</p>
            <h2>Flights planned around your occasion</h2>
            <p className="about-split__lead">
              Charter Flight Services arranges helicopter and private aircraft
              flights for travel, worship and celebration. Tell us what you
              have in mind and we take care of the rest.
            </p>
            <ul className="check-list">
              {highlights.map((h) => (
                <li key={h}><FiCheck /> {h}</li>
              ))}
            </ul>
            <Link to="/about" className="btn btn--outline">More about us</Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section--cream">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Our services</p>
              <h2>Choose your flight</h2>
            </div>
          </Reveal>
          <ServiceList />
        </div>
      </section>

      {/* Featured destinations */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="section-head section-head--row">
              <div>
                <p className="eyebrow">Destinations</p>
                <h2>Where we fly</h2>
              </div>
              <Link to="/destinations" className="text-link">View all destinations →</Link>
            </div>
          </Reveal>
          <div className="dest-grid">
            {featured.map((d, i) => (
              <Reveal key={d.id} delay={i * 100}>
                <DestinationCard destination={d} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Promo banners */}
      <section className="container promo-grid">
        {promos.map((p) => (
          <div
            key={p.id}
            className="promo"
            style={{ backgroundImage: `url(${p.image})` }}
          >
            <div className="promo__content">
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <Link to={p.link} className="btn btn--gold">{p.button}</Link>
            </div>
          </div>
        ))}
      </section>

      {/* Why choose us */}
      <section className="section why">
        <div className="container why__grid">
          <div>
            <p className="eyebrow eyebrow--light">Why choose us</p>
            <h2>Travel that feels<br />well looked after</h2>
          </div>
          <div className="why__items">
            {reasons.map((r) => {
              const Icon = r.icon;
              return (
                <div key={r.id} className="why__item">
                  <Icon size={26} />
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section section--cream">
        <div className="container">
          <Reveal>
            <div className="section-head">
              <p className="eyebrow">Testimonials</p>
              <h2>What our customers say</h2>
            </div>
          </Reveal>
          <div className="testimonial-grid">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={i * 120}>
                <TestimonialCard testimonial={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="cta">
        <div className="container cta__inner">
          <div>
            <h2>Ready to plan your flight?</h2>
            <p>Send us your date and destination. We'll reply with options and a quote.</p>
          </div>
          <Link to="/enquiry" className="btn btn--gold">Enquire Now</Link>
        </div>
      </section>
    </>
  );
}