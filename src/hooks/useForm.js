import { useState } from "react";
import { validateField, validateForm } from "../utils/validators";

export default function useForm(fields) {
  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    // once a field shows an error, re-check it while the user types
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

  // returns true when the form is valid; otherwise shows errors and focuses the first one
  const validate = () => {
    const found = validateForm(fields, values);
    setErrors(found);
    const first = fields.find((f) => found[f.name]);
    if (first) {
      document.getElementById(first.name)?.focus();
      return false;
    }
    return true;
  };

  const reset = () => {
    setValues({});
    setErrors({});
  };

  return { values, errors, handleChange, handleBlur, validate, reset };
}