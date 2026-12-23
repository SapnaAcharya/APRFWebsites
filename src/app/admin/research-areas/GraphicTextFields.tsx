type TextField = {
  field: string;
  label: string;
  max: number;
  multiline: boolean;
  help?: string;
};

/**
 * Wording fields of a Policy Research graphic, named text.<field>, inside its
 * SaveForm. Each shows today's default; an empty field uses it.
 */
export default function GraphicTextFields({
  idPrefix,
  legend,
  help,
  fields,
  values,
  defaults,
}: {
  idPrefix: string;
  legend: string;
  help?: string;
  fields: readonly TextField[];
  values: Record<string, string>;
  defaults: { [field: string]: unknown };
}) {
  return (
    <fieldset className="admin-fieldset">
      <legend>{legend}</legend>
      {help ? <small className="admin-help">{help}</small> : null}
      {fields.map((field) => {
        const id = `${idPrefix}-${field.field}`;
        const common = {
          id,
          name: `text.${field.field}`,
          defaultValue: values[field.field],
          maxLength: field.max,
          "aria-describedby": `${id}-help`,
        };
        return (
          <div className="admin-field" key={field.field}>
            <label htmlFor={id}>{field.label}</label>
            {field.multiline ? (
              <textarea {...common} rows={4} />
            ) : (
              <input {...common} type="text" />
            )}
            <small id={`${id}-help`} className="admin-help">
              {field.help ? `${field.help} ` : ""}Default: “
              {String(defaults[field.field])}”. Most {field.max} characters.
            </small>
          </div>
        );
      })}
    </fieldset>
  );
}
