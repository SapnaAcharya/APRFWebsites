import { prisma } from "@/app/lib/prisma";
import Field from "../Field";
import SaveForm from "../SaveForm";
import { saveContactLocation } from "../contact-location-actions";

/** Office hours and map position: both optional, shown on the Contact page only when set. */
export default async function ContactLocationForm() {
  const rows = await prisma.siteContent.findMany({ where: { key: { startsWith: "contact." } }, select: { key: true, content: true } });
  const get = (key: string) => rows.find((r) => r.key === key)?.content ?? "";

  return (
    <SaveForm action={saveContactLocation} submitLabel="Save office hours and map">
      <Field
        id="contact-hours"
        name="hours"
        label="Office hours"
        kind="textarea"
        value={get("contact.hours")}
        help="For example “Sunday to Friday, 10:00 to 17:00”. Leave empty to hide the office-hours card."
      />
      <Field
        id="contact-latitude"
        name="latitude"
        label="Map latitude"
        kind="text"
        value={get("contact.map.latitude")}
        help="Decimal degrees from the verified office location, for example 27.7000. Leave both map fields empty to hide the map."
      />
      <Field
        id="contact-longitude"
        name="longitude"
        label="Map longitude"
        kind="text"
        value={get("contact.map.longitude")}
        help="For example 85.3300. Use only coordinates APRF has confirmed."
      />
    </SaveForm>
  );
}
