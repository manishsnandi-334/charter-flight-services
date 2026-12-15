import { Link } from "react-router-dom";
import services from "../data/services";

export default function RelatedServices({ slugs }) {
  const items = slugs
    .map((slug) => services.find((s) => s.slug === slug && s.isActive))
    .filter(Boolean);

  if (items.length === 0) return null;

  return (
    <div className="related">
      {items.map((s) => (
        <Link key={s.id} to={`/services/${s.slug}`} className="related__item">
          <img src={s.image} alt={s.title} loading="lazy" />
          <span>{s.title}</span>
        </Link>
      ))}
    </div>
  );
}