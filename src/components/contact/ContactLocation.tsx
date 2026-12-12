
"use client";

import { MapPin, Navigation, Clock, ExternalLink } from "lucide-react";

const officeLocation = {
  address: "Official APRF office address to be confirmed",
  city: "Nepal",
  hours: "Official office hours to be confirmed",
};

// Replace these values with the verified APRF office coordinates.
// Do not publish an assumed location as APRF's office.
const officeCoordinates: {
  latitude: number | null;
  longitude: number | null;
} = {
  latitude: null,
  longitude: null,
};

export default function ContactLocation() {
  const hasLocation =
    officeCoordinates.latitude !== null &&
    officeCoordinates.longitude !== null;

  const mapUrl = hasLocation
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${
        officeCoordinates.longitude! - 0.01
      }%2C${officeCoordinates.latitude! - 0.01}%2C${
        officeCoordinates.longitude! + 0.01
      }%2C${officeCoordinates.latitude! + 0.01
      }&layer=mapnik&marker=${officeCoordinates.latitude}%2C${officeCoordinates.longitude}`
    : null;

  const directionsUrl = hasLocation
    ? `https://www.openstreetmap.org/directions?to=${officeCoordinates.latitude}%2C${officeCoordinates.longitude}`
    : null;

  return (
    <section className="contact-location-section section" id="contact-location">
      <div className="container">
        <div className="contact-location-heading">
          <span className="section-label">
            FIND OUR LOCATION
          </span>

          <h2 className="section-heading">
            Let&apos;s Meet and
            <span className="green-text"> Connect.</span>
          </h2>

          <p>
            We welcome opportunities for in-person conversations,
            institutional engagement, and meaningful collaboration.
            Find our office location and plan your visit.
          </p>
        </div>

        <div className="contact-location-layout">
          <div className="contact-map-wrapper">
            {hasLocation && mapUrl ? (
              <iframe
                title="APRF office location map"
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="contact-map-placeholder">
                <svg className="cmap-art" viewBox="0 0 360 170" aria-hidden="true" focusable="false">
                  {/* a stylised map: blocks, roads and a river. Not a real place. */}
                  <rect className="cmap-bg" x="0" y="0" width="360" height="170" rx="12" />
                  <path className="cmap-river" d="M-10 120 C 70 90, 120 150, 200 118 S 320 70, 380 96" />
                  {[
                    [20, 18, 54, 34], [86, 18, 40, 34], [140, 18, 70, 34], [222, 18, 46, 34], [282, 18, 60, 34],
                    [20, 130, 60, 28], [96, 140, 48, 22], [236, 134, 50, 26], [300, 130, 44, 30],
                  ].map(([x, y, w, h]) => (
                    <rect key={`${x}-${y}`} className="cmap-block" x={x} y={y} width={w} height={h} rx="3" />
                  ))}
                  <path className="cmap-road" d="M0 64 H360 M0 106 H360 M130 0 V170 M270 0 V170" />
                  <ellipse className="cmap-ring" cx="200" cy="82" rx="30" ry="12" />
                  <path className="cmap-pin" d="M200 30 a14 14 0 0 1 14 14 c0 11 -14 28 -14 28 s-14 -17 -14 -28 a14 14 0 0 1 14 -14 Z" />
                  <circle className="cmap-pin-dot" cx="200" cy="44" r="5" />
                </svg>

                <span>OFFICE LOCATION</span>

                <h3>Location Map Coming Soon</h3>

                <p>
                  APRF&apos;s verified office address and coordinates
                  will be added here once confirmed.
                </p>
              </div>
            )}

            <div className="contact-map-caption">
              <MapPin size={16} />
              <span>APRF Office Location</span>
            </div>
          </div>

          <aside className="contact-location-card">
            <div className="contact-location-card-icon">
              <MapPin size={24} />
            </div>

            <span className="contact-location-eyebrow">
              VISIT APRF
            </span>

            <h3>Our Office</h3>

            <div className="contact-location-detail">
              <span>ADDRESS</span>
              <p>{officeLocation.address}</p>
              <p>{officeLocation.city}</p>
            </div>

            <div className="contact-location-divider" />

            <div className="contact-location-detail">
              <span>OFFICE HOURS</span>
              <div className="contact-location-hours">
                <Clock size={17} />
                <p>{officeLocation.hours}</p>
              </div>
            </div>

            <div className="contact-location-divider" />

            <p className="contact-location-note">
              Please confirm the office address and availability
              before planning an in-person visit.
            </p>

            {directionsUrl ? (
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-directions-button"
              >
                <Navigation size={17} />
                Get Directions
                <ExternalLink size={15} />
              </a>
            ) : (
              <span className="contact-directions-disabled">
                Directions available after location confirmation
              </span>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
