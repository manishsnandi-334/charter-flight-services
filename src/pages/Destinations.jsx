import { Link } from "react-router-dom";
import destinations from "../data/destinations";
import services from "../data/services";
import usePageTitle from "../hooks/usePageTitle";


export default function Destinations() {
usePageTitle("About Us");
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="eyebrow">Where we fly</p>
          <h1>Destinations</h1>
          <p>Pilgrimage towns, coastal cities and business hubs. See which services we offer in each.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {destinations.length === 0 ? (
            <p>No destinations to show right now. Please check back soon.</p>
          ) : (
            <div className="dest-rows">
              {destinations.map((d) => {
                const related = d.services
                  .map((slug) => services.find((s) => s.slug === slug && s.isActive))
                  .filter(Boolean);
                const enquiryLink = related[0]
                  ? `/enquiry?service=${related[0].slug}`
                  : "/enquiry";

                return (
                  <article key={d.id} id={d.slug} className="dest-row">
                    <div className="dest-row__img">
                      <img
                        src={d.image}
                        alt={d.name}
                        loading="lazy"
                        onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
                      />
                    </div>
                    <div className="dest-row__body">
                      <p className="eyebrow">{d.tagline}</p>
                      <h2>{d.name}</h2>
                      <p>{d.description}</p>

                      {related.length > 0 && (
                        <div className="chips">
                          {related.map((s) => (
                            <Link key={s.id} to={`/services/${s.slug}`} className="chip">
                              {s.title}
                            </Link>
                          ))}
                        </div>
                      )}

                      <Link to={enquiryLink} className="btn btn--gold">
                        Enquire about {d.name}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}