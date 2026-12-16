import { Link } from "react-router-dom";
import Tilt from "./Tilt";

export default function ServiceCard({ service }) {
  return (
    <Tilt>
      <article className="service-card">
        <div className="service-card__img">
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
          />
        </div>
        <div className="service-card__body">
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <div className="service-card__actions">
            <Link to={`/services/${service.slug}`} className="btn btn--outline">View Details</Link>
            <Link to={`/enquiry?service=${service.slug}`} className="btn btn--gold">Enquire</Link>
          </div>
        </div>
      </article>
    </Tilt>
  );
}