import { MapPin, Navigation, Clock, ExternalLink } from "lucide-react";
import type { ContactText } from "@/content/pages/contact";
import { renderAccent } from "@/lib/content/accent";
import Image from "next/image";

/* Shown only when the office position is set (Admin → Contact → Office hours
   and map). Wording: Admin → Contact → Office location. */
export default function ContactLocation({
  text,
  address,
  hours,
  latitude,
  longitude,
  illustration,
}: {
  text: ContactText["location"];
  address: string;
  hours: string | null;
  latitude: number;
  longitude: number;
  illustration?: string;
}) {
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.01}%2C${latitude - 0.01}%2C${
    longitude + 0.01
  }%2C${latitude + 0.01}&layer=mapnik&marker=${latitude}%2C${longitude}`;
  const directionsUrl = `https://www.openstreetmap.org/directions?to=${latitude}%2C${longitude}`;

  return (
    <section className="contact-location-section section" id="contact-location">
      <div className="container">
        <div className="contact-location-heading">
          <span className="section-label">{text.label}</span>
          <h2 className="section-heading">{renderAccent(text.heading, (s, k) => <span key={k} className="green-text">{s}</span>)}</h2>
          <p>{text.description}</p>
        </div>

        <div className="contact-location-layout">
          <div className="contact-map-wrapper">
            <iframe
              title={text.mapCaption}
              src={mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="contact-map-caption">
              <MapPin size={16} />
              <span>{text.mapCaption}</span>
            </div>
          </div>

          <aside className="contact-location-card">
            {illustration && <Image className="contact-location-illustration" src={illustration} alt="" width={640} height={360} />}
            <div className="contact-location-card-icon">
              <MapPin size={24} />
            </div>
            <span className="contact-location-eyebrow">{text.cardEyebrow}</span>
            <h3>{text.cardTitle}</h3>

            <div className="contact-location-detail">
              <span>{text.addressLabel}</span>
              <p>{address}</p>
            </div>

            {hours && (
              <>
                <div className="contact-location-divider" />
                <div className="contact-location-detail">
                  <span>{text.hoursLabel}</span>
                  <div className="contact-location-hours">
                    <Clock size={17} />
                    <p>{hours}</p>
                  </div>
                </div>
              </>
            )}

            <div className="contact-location-divider" />
            <p className="contact-location-note">{text.note}</p>

            <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="contact-directions-button">
              <Navigation size={17} />
              {text.directionsLabel}
              <ExternalLink size={15} />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
