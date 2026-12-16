import { useParams, Link } from "react-router-dom";
import { FiCheckCircle, FiAlertTriangle, FiPhone } from "react-icons/fi";
import services from "../data/services";
import serviceDetails from "../data/serviceDetails";
import PackageCard from "../components/PackageCard";
import FAQAccordion from "../components/FAQAccordion";
import RelatedServices from "../components/RelatedServices";
import NotFound from "./NotFound";
import usePageTitle from "../hooks/usePageTitle";
import useParallax from "../hooks/useParallax";

export default function ServiceDetails() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug && s.isActive);

  usePageTitle(service ? service.title : "Page not found");
  const heroRef = useParallax();

  // Unknown or inactive slug: show the 404 page
  if (!service) return <NotFound />;

  // Services added later without detail content still render safely
  const details = serviceDetails[slug] || {};
  const {
    tagline,
    overview,
    benefits = [],
    packagesTitle = "Packages",
    packages = [],
    emergencyNote,
    faqs = [],
    related = [],
  } = details;

  return (
    <>
      <section className="detail-hero" ref={heroRef}>
        <div
          className="detail-hero__bg"
          style={{ backgroundImage: `url(${service.image})` }}
        />
        <div className="detail-hero__overlay" />
        <div className="container detail-hero__content">
          <p className="eyebrow eyebrow--light">
            <Link to="/services">Services</Link> / {service.title}
          </p>
          <h1>{service.title}</h1>
          <p>{tagline || service.description}</p>
          <Link to={`/enquiry?service=${service.slug}`} className="btn btn--gold">
            {slug === "private-jets" || slug === "wedding-arrival"
              ? "Request a Quote"
              : "Enquire Now"}
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="container detail-intro">
          <div>
            <p className="eyebrow">Overview</p>
            <h2>About this service</h2>
            <p className="detail-intro__text">{overview || service.description}</p>

            {emergencyNote && (
              <div className="notice">
                <FiAlertTriangle size={22} />
                <div>
                  <p>{emergencyNote}</p>
                  <p className="notice__call">
                    <FiPhone /> Emergency: <strong>112</strong>
                  </p>
                </div>
              </div>
            )}
          </div>

          <aside className="detail-features">
            <h3>Key features</h3>
            <ul>
              {[...service.features, ...benefits].map((f) => (
                <li key={f}><FiCheckCircle /> {f}</li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {packages.length > 0 && (
        <section className="section section--cream">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Options</p>
              <h2>{packagesTitle}</h2>
            </div>
            <div className="pkg-grid">
              {packages.map((p) => (
                <PackageCard key={p.name} item={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="section">
          <div className="container detail-faq">
            <div className="section-head">
              <p className="eyebrow">Questions</p>
              <h2>Frequently asked</h2>
            </div>
            <FAQAccordion items={faqs} />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section section--cream">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Explore more</p>
              <h2>Related services</h2>
            </div>
            <RelatedServices slugs={related} />
          </div>
        </section>
      )}

      <section className="cta">
        <div className="container cta__inner">
          <div>
            <h2>Interested in {service.title}?</h2>
            <p>Send us your details and we will get back with options.</p>
          </div>
          <Link to={`/enquiry?service=${service.slug}`} className="btn btn--gold">
            Enquire Now
          </Link>
        </div>
      </section>
    </>
  );
}