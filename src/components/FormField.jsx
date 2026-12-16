import { today } from "../utils/validators";

export default function FormField({ field, value, error, onChange, onBlur }) {
  const { name, label, type, required, placeholder, options = [], min, max } = field;

  const shared = {
    id: name,
    name,
    value,
    onChange,
    onBlur,
    className: error ? "has-error" : "",
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${name}-error` : undefined,
  };

  let control;
  if (type === "select") {
    control = (
      <select {...shared}>
        <option value="">Select…</option>
        {options.map((o) => {
          const opt = typeof o === "string" ? { value: o, label: o } : o;
          return <option key={opt.value} value={opt.value}>{opt.label}</option>;
        })}
      </select>
    );
  } else if (type === "textarea") {
    control = <textarea rows={4} placeholder={placeholder} {...shared} />;
  } else {
    control = (
      <input
        type={type}
        placeholder={placeholder}
        min={type === "date" ? today() : min}
        max={max}
        {...shared}
      />
    );
  }

  return (
    <div className={`field ${field.full || type === "textarea" ? "field--full" : ""}`}>
      <label htmlFor={name}>
        {label}
        {required && <span className="req"> *</span>}
      </label>
      {control}
      {error && (
        <p id={`${name}-error`} className="field__error" role="alert">{error}</p>
      )}
    </div>
  );
}