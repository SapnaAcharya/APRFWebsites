import { MapPin, Mail, Phone, Globe, Clock } from "lucide-react";
import { getSiteDetails } from "@/lib/db/queries";
import { renderAccent } from "@/lib/content/accent";
import type { ContactText } from "@/content/pages/contact";

/* The address, phone, email and website come from Admin → Site details,
   the same values as the top bar and footer; the headings and card labels
   from Admin → Page wording → Contact. Office hours have not been provided,
   so there is no hours card until they are. */
export default async function ContactInformation({ text, hours }: { text: ContactText["details"]; hours: string | null }) {
  const site = await getSiteDetails();
  const contactDetails = [
    {
      icon: MapPin,
      id: "contact-detail-address",
      label: text.addressLabel,
      title: text.addressTitle,
      value: site.address,
      href: undefined as string | undefined,
    },
    {
      icon: Phone,
      id: "contact-detail-phone",
      label: text.phoneLabel,
      title: text.phoneTitle,
      value: site.phone,
      href: site.phoneHref,
    },
    {
      icon: Mail,
      id: "contact-detail-email",
      label: text.emailLabel,
      title: text.emailTitle,
      value: site.email,
      href: site.emailHref,
    },
    ...(hours
      ? [{ icon: Clock, id: "contact-detail-hours", label: text.hoursLabel, title: text.hoursTitle, value: hours, href: undefined as string | undefined }]
      : []),
    {
      icon: Globe,
      id: "contact-detail-website",
      label: text.websiteLabel,
      title: text.websiteTitle,
      value: site.website,
      href: site.websiteHref,
    },
  ];

  return (
    <section
      className="contact-information section"
      id="contact-information"
    >
      <div className="container">
        <div className="contact-information-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{renderAccent(text.heading, (s, k) => <span key={k} className="green-text">{s}</span>)}</h2>

          <p className="contact-information-intro">{text.description}</p>
        </div>

        <div className="contact-information-layout">
          <div className="cinfo-card">
            <div className="contact-details-grid">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    className="contact-detail-card"
                    key={item.id}
                    id={item.id}
                  >
                    <div className="contact-detail-icon">
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    <div className="contact-detail-body">
                      <span className="contact-detail-label">
                        {item.label}
                      </span>

                      <h3>{item.title}</h3>

                      <p className="contact-detail-value">
                        {item.href ? (
                          <a href={item.href}>{item.value}</a>
                        ) : (
                          item.value
                        )}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
