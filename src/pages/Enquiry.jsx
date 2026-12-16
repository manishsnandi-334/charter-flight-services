import { useSearchParams } from "react-router-dom";
import { FiPhone, FiMail } from "react-icons/fi";
import EnquiryForm from "../components/EnquiryForm";
import services from "../data/services";
import usePageTitle from "../hooks/usePageTitle";

const steps = [
  "Send your enquiry with the details of your flight.",
  "Our team reviews it and calls or emails you with options.",
  "Confirm your choice and we plan the rest with you.",
];

export default function Enquiry() {
  // inside the component:
usePageTitle("Plan Your Flight");

  const [params] = useSearchParams();
  const slug = params.get("service") || "";
  // ignore unknown or inactive services in the URL
  const initial = services.some((s) => s.slug === slug && s.isActive) ? slug : "";

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="eyebrow">Book or enquire</p>
          <h1>Plan Your Flight</h1>
          <p>Share a few details and we will get back to you with options and a quote.</p>
        </div>
      </section>

      <section className="section">
        <div className="container enquiry-layout">
          {/* key re-creates the form when the ?service= value changes */}
          <EnquiryForm key={initial} initialService={initial} />

          <aside className="enquiry-side">
            <h3>What happens next</h3>
            <ol>
              {steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <h3>Prefer to talk?</h3>
            <p><FiPhone /> +91 98765 43210</p>
            <p><FiMail /> enquiry@charterflightservices.example</p>
          </aside>
        </div>
      </section>
    </>
  );
}