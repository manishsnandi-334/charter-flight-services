import ServiceCard from "./ServiceCard";
import Reveal from "./Reveal";
import services from "../data/services";

export default function ServiceList({ limit }) {
  const active = services.filter((s) => s.isActive);
  const list = limit ? active.slice(0, limit) : active;

  if (list.length === 0) {
    return <p>No services available right now. Please check back soon.</p>;
  }

  return (
    <div className="service-grid">
      {list.map((s, i) => (
        <Reveal key={s.id} delay={(i % 3) * 120}>
          <ServiceCard service={s} />
        </Reveal>
      ))}
    </div>
  );
}