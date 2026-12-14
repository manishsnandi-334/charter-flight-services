import { Link } from "react-router-dom";
import services from "../data/services";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h3 className="footer__logo">Charter <span>Flight Services</span></h3>
          <p>Helicopter charters, private jets and pilgrimage flights across India.</p>
        </div>

        <div>
          <h4>Services</h4>
          <ul>
            {services.filter((s) => s.isActive).map((s) => (
              <li key={s.id}><Link to={`/services/${s.slug}`}>{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/destinations">Destinations</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul>
            <li>+91 98765 43210</li>
            <li>enquiry@charterflightservices.example</li>
            <li>Airport Road, Hydrabad</li>
          </ul>
        </div>
      </div>
      <div className="footer__bottom">
        © {new Date().getFullYear()} Charter Flight Services.
      </div>
    </footer>
  );
}