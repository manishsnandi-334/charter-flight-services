import { Link } from "react-router-dom";

export default function DestinationCard({ destination }) {
  const { name, tagline, image, services } = destination;
  return (
    <Link to={`/enquiry?service=${services[0]}`} className="dest-card">
      <img
        src={image}
        alt={name}
        loading="lazy"
        onError={(e) => { e.currentTarget.style.visibility = "hidden"; }}
      />
      <div className="dest-card__text">
        <h3>{name}</h3>
        <p>{tagline}</p>
      </div>
    </Link>
  );
}