/** Label, input, and optional hint used by account forms. */
export default function FormField({
  id,
  label,
  hint,
  className = "",
  children,
}) {
  return (
    <div className={`form-field ${className}`.trim()}>
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && <small>{hint}</small>}
    </div>
  );
}
