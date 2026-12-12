import { MapPin, Mail, Phone, Globe } from "lucide-react";

/* Details supplied by APRF. "Visit Our Website" is new wording, pending
   APRF approval. Office hours have not been provided, so there is no hours
   card until they are. */
const contactDetails = [
  {
    icon: MapPin,
    id: "contact-detail-address",
    label: "Office Address",
    title: "Visit Our Office",
    value: "Shantinagar, Kathmandu, Nepal",
    href: undefined as string | undefined,
  },
  {
    icon: Phone,
    id: "contact-detail-phone",
    label: "Phone Number",
    title: "Give Us a Call",
    value: "+977 – 1 – 4516444",
    href: "tel:+97714516444",
  },
  {
    icon: Mail,
    id: "contact-detail-email",
    label: "Email Address",
    title: "Send Us an Email",
    value: "info@aprfnepal.org",
    href: "mailto:info@aprfnepal.org",
  },
  {
    icon: Globe,
    id: "contact-detail-website",
    label: "Website",
    title: "Visit Our Website",
    value: "www.aprfnepal.org",
    href: "https://www.aprfnepal.org",
  },
];

export default function ContactInformation() {
  return (
    <section
      className="contact-information section"
      id="contact-information"
    >
      <div className="container">
        <div className="contact-information-heading">
          <span className="section-label">
            GET IN TOUCH
          </span>

          <h2 className="section-heading">
            We&apos;re Here to
            <span className="green-text"> Hear From You.</span>
          </h2>

          <p className="contact-information-intro">
            Whether you have a question, a research inquiry, or an
            opportunity to collaborate, use the contact information
            below to connect with APRF.
          </p>
        </div>

        <div className="contact-information-layout">
          <div className="cinfo-card">
            <div className="contact-details-grid">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                return (
                  <article
                    className="contact-detail-card"
                    key={item.label}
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
