import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FiAlertTriangle, FiCheckCircle } from "react-icons/fi";
import services from "../data/services";
import {
  commonFields, closingField, getServiceFields, serviceNotices, submitLabels,
} from "../data/enquiryConfig";
import { validateField, validateForm } from "../utils/validators";
import useApp from "../hooks/useApp";
import FormField from "./FormField";

const activeServices = services.filter((s) => s.isActive);

const serviceField = {
  name: "service",
  label: "Service Type",
  type: "select",
  required: true,
  full: true,
  options: activeServices.map((s) => ({ value: s.slug, label: s.title })),
};

export default function EnquiryForm({ initialService = "" }) {
  const { addEnquiry } = useApp();
  const [service, setService] = useState(initialService);
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(null);

  // The fields change with the selected service
  const fields = useMemo(() => {
    if (!service) return commonFields;
    const all = [...commonFields, ...getServiceFields(service)];
    if (!all.some((f) => f.name === "additionalRequirements")) all.push(closingField);
    return all;
  }, [service]);

  const handleServiceChange = (e) => {
    setService(e.target.value);
    // keep the contact details, clear the service-specific ones
    setValues((prev) => ({
      fullName: prev.fullName || "",
      email: prev.email || "",
      mobile: prev.mobile || "",
    }));
    setErrors({});
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name]) {
      const field = fields.find((f) => f.name === name);
      setErrors((prev) => ({ ...prev, [name]: validateField(field, value, next) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const field = fields.find((f) => f.name === name);
    if (!field) return;
    setErrors((prev) => ({ ...prev, [name]: validateField(field, value, values) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!service) {
      setErrors({ ...validateForm(commonFields, values), service: "Please select a service" });
      document.getElementById("service")?.focus();
      return;
    }

    const found = validateForm(fields, values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = fields.find((f) => found[f.name]);
      document.getElementById(first.name)?.focus();
      return;
    }

    const clean = fields.reduce((acc, f) => {
      acc[f.name] = (values[f.name] ?? "").toString().trim();
      return acc;
    }, {});

    const selected = activeServices.find((s) => s.slug === service);
    const record = addEnquiry({ service, serviceTitle: selected.title, ...clean });

    setSuccess(record);
    setValues({});
    setService("");
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (success) {
    return (
      <div className="form-card success-card" role="status">
        <FiCheckCircle size={54} />
        <h2>Enquiry received</h2>
        <p>
          Thank you, {success.fullName}. We have your enquiry for{" "}
          <strong>{success.serviceTitle}</strong> and will contact you on{" "}
          <strong>{success.mobile}</strong>.
        </p>
        <p className="success-card__ref">Reference: <strong>{success.id}</strong></p>
        <div className="form-actions" style={{ justifyContent: "center" }}>
          <button className="btn btn--gold" onClick={() => setSuccess(null)}>
            Send another enquiry
          </button>
          <Link to="/" className="btn btn--outline">Back to Home</Link>
        </div>
      </div>
    );
  }

  const notice = serviceNotices[service];

  return (
    <div className="form-card">
      <h2>Tell us about your trip</h2>
      <p className="form-card__intro">Fields marked * are required.</p>

      {notice && (
        <div className="notice">
          <FiAlertTriangle size={22} />
          <p>{notice}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <FormField
            field={serviceField}
            value={service}
            error={errors.service}
            onChange={handleServiceChange}
          />

          {fields.map((f) => (
            <FormField
              key={f.name}
              field={f}
              value={values[f.name] ?? ""}
              error={errors[f.name]}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          ))}

          {!service && (
            <p className="field--full form-card__intro">
              Choose a service above to see the details we need for it.
            </p>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn--gold">
            {submitLabels[service] || "Send Enquiry"}
          </button>
        </div>
      </form>
    </div>
  );
}