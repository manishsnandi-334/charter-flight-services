import ServiceCard from "./ServiceCard";
import services from "../data/services";

export default function ServiceList({ limit }) {
  const active = services.filter((s) => s.isActive);
  const list = limit ? active.slice(0, limit) : active;

  if (list.length === 0) {
    return <p>No services available right now. Please check back soon.</p>;  // empty state (SRS 9.1)
  }

  return (
    <div className="service-grid">
      {list.map((s) => (
        <ServiceCard key={s.id} service={s} />
      ))}
    </div>
  );
}