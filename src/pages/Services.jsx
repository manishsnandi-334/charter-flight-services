import ServiceList from "../components/ServiceList";
import usePageTitle from "../hooks/usePageTitle";


export default function Services() {

usePageTitle("Aviation Services");
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <p className="eyebrow">What we fly</p>
          <h1>Aviation Services</h1>
          <p>From a quiet sunrise ride to a full private-jet charter, choose the flight that fits your occasion.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <ServiceList />
        </div>
      </section>
    </>
  );
}