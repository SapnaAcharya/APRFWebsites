/** One labelled form field for the admin editors. */
export default function Field({
  id,
  name,
  label,
  kind,
  value,
  required,
  help,
}: {
  id: string;
  name: string;
  label: string;
  kind: "text" | "textarea" | "lines";
  value: string;
  required?: boolean;
  help?: string;
}) {
  const helpId = help ? `${id}-help` : undefined;
  const rows = kind === "text" ? 1 : Math.min(12, Math.max(3, value.split("\n").length + 1, Math.ceil(value.length / 90) + 1));

  return (
    <div className="admin-field">
      <label htmlFor={id}>
        {label}
        {required && <span className="admin-required"> (required)</span>}
      </label>
      {kind === "text" ? (
        <input id={id} name={name} type="text" defaultValue={value} required={required} aria-describedby={helpId} />
      ) : (
        <textarea id={id} name={name} defaultValue={value} rows={rows} required={required} aria-describedby={helpId} />
      )}
      {help && (
        <small id={helpId} className="admin-help">
          {help}
        </small>
      )}
    </div>
  );
}
