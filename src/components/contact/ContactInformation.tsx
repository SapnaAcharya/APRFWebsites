import { MapPin, Mail, Phone, Clock, ExternalLink } from "lucide-react";
import { FaFacebook, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";

const contactDetails = [
  {
    icon: MapPin,
    label: "Office Address",
    title: "Visit Our Office",
    value: "Official office address to be added",
    note: "The verified APRF office location will be published here.",
  },
  {
    icon: Mail,
    label: "Email Address",
    title: "Send Us an Email",
    value: "Official email address to be added",
    note: "A verified organizational email address will be added here.",
  },
  {
    icon: Phone,
    label: "Phone Number",
    title: "Give Us a Call",
    value: "Official phone number to be added",
    note: "The organization's verified contact number will be published here.",
  },
  {
    icon: Clock,
    label: "Office Hours",
    title: "When to Reach Us",
    value: "Official office hours to be confirmed",
    note: "Working days and office hours will be updated once confirmed.",
  },
];

const socialPlatforms = [
  {
    name: "Facebook",
    icon: FaFacebook,
  },
  {
    name: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    name: "Instagram",
    icon: FaInstagram,
  },
  {
    name: "YouTube",
    icon: FaYoutube,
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
          <div className="contact-details-grid">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  className="contact-detail-card"
                  key={item.label}
                >
                  <div className="contact-detail-icon">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <span className="contact-detail-label">
                    {item.label}
                  </span>

                  <h3>{item.title}</h3>

                  <p className="contact-detail-value">
                    {item.value}
                  </p>

                  <p className="contact-detail-note">
                    {item.note}
                  </p>
                </article>
              );
            })}
          </div>

          <aside className="contact-social-panel">
            <div className="contact-social-decoration">
              <span />
              <span />
              <span />
            </div>

            <span className="contact-social-eyebrow">
              STAY CONNECTED
            </span>

            <h3>
              Follow Our
              <br />
              <span>Journey.</span>
            </h3>

            <p>
              Stay connected with APRF for institutional updates,
              research activities, publications, and opportunities
              for engagement.
            </p>

            <div className="contact-social-list">
              {socialPlatforms.map((platform) => {
                const Icon = platform.icon;

                return (
                  <div
                    className="contact-social-item"
                    key={platform.name}
                  >
                    <div className="contact-social-name">
                      <Icon size={19} strokeWidth={1.7} />
                      <span>{platform.name}</span>
                    </div>

                    <span className="contact-social-status">
                      Official link to be added
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="contact-social-footer">
              <span>APRF — Apex Policy Research Foundation</span>
              <ExternalLink size={16} />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
