/** Password input with an accessible show/hide control. */
export default function PasswordInput({
  id,
  name,
  value,
  onChange,
  visible,
  onToggle,
  placeholder,
  autoComplete = "new-password",
  minLength,
  required = true,
  buttonClassName = "",
}) {
  return (
    <div className="password-input">
      <input
        id={id}
        type={visible ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        minLength={minLength}
        required={required}
      />
      <button
        type="button"
        onClick={onToggle}
        className={buttonClassName}
        aria-label={visible ? "Hide password" : "Show password"}
      >
        {visible ? "Hide" : "Show"}
      </button>
    </div>
  );
}
