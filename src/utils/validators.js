// Today's date as YYYY-MM-DD in the user's own time zone
export const today = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

// Indian mobile: 10 digits starting 6-9, optional +91 / 91 / 0 prefix
export const isMobile = (v) =>
  /^(\+91|91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, ""));

// Returns an error message, or "" when the value is valid
export function validateField(field, value, values = {}) {
  const v = (value ?? "").toString().trim();

  if (!v) return field.required ? `${field.label} is required` : "";

  if (field.minLength && v.length < field.minLength) {
    return `${field.label} must be at least ${field.minLength} characters`;
  }

  switch (field.type) {
    case "email":
      return isEmail(v) ? "" : "Enter a valid email address, like name@example.com";

    case "tel":
      return isMobile(v) ? "" : "Enter a valid 10-digit mobile number";

    case "number": {
      const n = Number(v);
      if (!Number.isInteger(n)) return `${field.label} must be a whole number`;
      if (field.min !== undefined && n < field.min) return `${field.label} must be at least ${field.min}`;
      if (field.max !== undefined && n > field.max) return `${field.label} cannot be more than ${field.max}`;
      return "";
    }

    case "date": {
      if (v < today()) return "Please choose today or a later date";
      const other = field.after && values[field.after];
      if (other && v < other) return field.afterMessage || "This date is earlier than the start date";
      return "";
    }

    default:
      return "";
  }
}

export function validateForm(fields, values) {
  const errors = {};
  fields.forEach((f) => {
    const message = validateField(f, values[f.name], values);
    if (message) errors[f.name] = message;
  });
  return errors;
}