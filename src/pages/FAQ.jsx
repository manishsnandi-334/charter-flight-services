import { useState } from "react";
import { Link } from "react-router-dom";
import FAQAccordion from "../components/FAQAccordion";
import faqs, { faqCategories } from "../data/faqs";
import usePageTitle from "../hooks/usePageTitle";


export default function FAQ() {
usePageTitle("FQS");
  const [category, setCategory] = useState("All");
  const visible = category === "All" ? faqs : faqs.filter((f) => f.category === category);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="eyebrow">Help centre</p>
          <h1>Frequently Asked Questions</h1>
          <p>Quick answers about booking, pricing, safety and our services.</p>
        </div>
      </section>

      <section className="section">
        <div className="container faq-wrap">
          <div className="filter-bar" role="group" aria-label="Filter questions by topic">
            {faqCategories.map((c) => (
              <button
                key={c}
                className={`filter-btn ${category === c ? "is-active" : ""}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* key resets the open item when the topic changes */}
          <FAQAccordion key={category} items={visible} />

          <p className="faq-wrap__more">
            Still have a question? <Link to="/contact" className="text-link">Contact us</Link>
          </p>
        </div>
      </section>
    </>
  );
}