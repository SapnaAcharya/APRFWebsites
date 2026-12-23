import ContactHero from "@/components/contact/ContactHero";
import ContactIntroduction from "@/components/contact/ContactIntroduction";
import ContactInformation from "@/components/contact/ContactInformation";
import ContactForm from "@/components/contact/ContactForm";
import { CONTACT_TEXT_PREFIX, contactText } from "@/content/pages/contact";
import ContactLocation from "@/components/contact/ContactLocation";
import { getContactLocation, getImageSlots, getSiteDetails } from "@/lib/db/queries";
import { getPageText } from "@/lib/db/page-text";
import { pageMetadata } from "@/lib/db/seo";

export function generateMetadata() {
  return pageMetadata("/contact");
}

export default async function ContactPage() {
  const [text, images, place, site] = await Promise.all([
    getPageText(CONTACT_TEXT_PREFIX, contactText),
    getImageSlots(),
    getContactLocation(),
    getSiteDetails(),
  ]);

  return (
    <>
      <ContactHero text={text.hero} image={images["contact.hero"].src} animation={images["contact.hero"].animation} />
      <ContactIntroduction text={text.intro} illustration={images["contact.path.illustration"].customised ? images["contact.path.illustration"].src : undefined} />
      <ContactInformation text={text.details} hours={place.hours} />
      {place.latitude !== null && place.longitude !== null && (
        <ContactLocation text={text.location} address={site.address} hours={place.hours} latitude={place.latitude} longitude={place.longitude} illustration={images["contact.location.illustration"].customised ? images["contact.location.illustration"].src : undefined} />
      )}
      <ContactForm text={text.form} />
    </>
  );
}
