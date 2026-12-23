/** A password input in the admin's field style. */
export default function PasswordField({
  id,
  name,
  label,
  autoComplete,
  help,
}: {
  id: string;
  name: string;
  label: string;
  autoComplete: "current-password" | "new-password";
  help?: string;
}) {
  const helpId = help ? `${id}-help` : undefined;
  return (
    <div className="admin-field">
      <label htmlFor={id}>
        {label}
        <span className="admin-required"> (required)</span>
      </label>
      <input id={id} name={name} type="password" autoComplete={autoComplete} required maxLength={200} aria-describedby={helpId} />
      {help && (
        <small id={helpId} className="admin-help">
          {help}
        </small>
      )}
    </div>
  );
}
