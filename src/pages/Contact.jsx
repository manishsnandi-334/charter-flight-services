import { FiPhone, FiMail, FiMapPin, FiClock } from "react-icons/fi";
import ContactForm from "../components/ContactForm";
import { contactInfo } from "../data/contactConfig";
import usePageTitle from "../hooks/usePageTitle";


const rows = [
  { icon: FiPhone, label: "Phone", value: contactInfo.phone },
  { icon: FiMail, label: "Email", value: contactInfo.email },
  { icon: FiMapPin, label: "Office", value: contactInfo.address },
  { icon: FiClock, label: "Hours", value: contactInfo.hours },
];

export default function Contact() {
  
  usePageTitle("Contact Us");
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="eyebrow">Get in touch</p>
          <h1>Contact Us</h1>
          <p>Questions about a flight, a quote or a booking? Write to us and we will reply soon.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info">
            <h2>Reach our team</h2>
            <ul>
              {rows.map((r) => {
                const Icon = r.icon;
                return (
                  <li key={r.label}>
                    <span className="contact-info__icon"><Icon size={20} /></span>
                    <div>
                      <strong>{r.label}</strong>
                      <p>{r.value}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="map-placeholder">
              <FiMapPin size={28} />
              <p>Map placeholder<br />(Pune office)</p>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}