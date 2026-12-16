import Tilt from "./Tilt";

export default function PackageCard({ item }) {
  return (
    <Tilt max={6}>
      <div className="pkg-card">
        {item.image && <img src={item.image} alt={item.name} loading="lazy" />}
        <div className="pkg-card__body">
          <h3>{item.name}</h3>
          <p className="pkg-card__meta">{item.duration}</p>
          <p>{item.detail}</p>
          {item.locations && <p className="pkg-card__loc">Locations: {item.locations}</p>}
        </div>
      </div>
    </Tilt>
  );
}