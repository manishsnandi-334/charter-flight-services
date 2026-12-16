import { useState } from "react";
import { FiCheckCircle } from "react-icons/fi";
import FormField from "./FormField";
import useForm from "../hooks/useForm";
import useApp from "../hooks/useApp";
import { contactFields } from "../data/contactConfig";

export default function ContactForm() {
  const { addMessage } = useApp();
  const { values, errors, handleChange, handleBlur, validate, reset } = useForm(contactFields);
  const [sent, setSent] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(null);
    if (!validate()) return;

    const clean = contactFields.reduce((acc, f) => {
      acc[f.name] = (values[f.name] ?? "").toString().trim();
      return acc;
    }, {});

    setSent(addMessage(clean));
    reset();
  };

  return (
    <div className="form-card">
      <h2>Send us a message</h2>
      <p className="form-card__intro">Fields marked * are required.</p>

      {sent && (
        <div className="alert-success" role="status">
          <FiCheckCircle size={22} />
          <p>
            Thank you, {sent.fullName}. Your message has been received
            (reference <strong>{sent.id}</strong>). We will reply by email soon.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          {contactFields.map((f) => (
            <FormField
              key={f.name}
              field={f}
              value={values[f.name] ?? ""}
              error={errors[f.name]}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          ))}
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn--gold">Send Message</button>
        </div>
      </form>
    </div>
  );
}