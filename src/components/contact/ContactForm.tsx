
"use client";

import { useState, useTransition, type FormEvent } from "react";
import {
  Send,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import {
  CONTACT_LIMITS,
  INQUIRY_TYPES,
  validateContact,
  type ContactFields,
} from "@/lib/content/contact";
import { submitContactMessage } from "@/app/contact/actions";
import { renderAccent } from "@/lib/content/accent";
import type { ContactText } from "@/content/pages/contact";

const inquiryTypes = INQUIRY_TYPES;

type ContactFormData = ContactFields;

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  inquiryType: "",
  message: "",
  consent: false,
};

/* Wording around the form: Admin → Page wording → Contact
   (src/content/pages/contact.ts). Field labels and messages stay here. */
export default function ContactForm({ text }: { text: ContactText["form"] }) {
  const [formData, setFormData] =
    useState<ContactFormData>(initialFormData);

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormData, string>>
  >({});

  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");
  const [sending, startSending] = useTransition();
  // Hidden field for spam bots (see submitContactMessage).
  const [website, setWebsite] = useState("");

  function handleChange(
    field: keyof ContactFormData,
    value: string | boolean
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));

    setSubmitted(false);
    setServerError("");
  }

  function validateForm() {
    // Same rules as the server (src/lib/content/contact.ts).
    const newErrors = validateContact(formData);

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (sending) return;

    if (!validateForm()) {
      setSubmitted(false);
      return;
    }

    setServerError("");
    startSending(async () => {
      try {
        const result = await submitContactMessage({ ...formData, website });
        if (result.ok) {
          setSubmitted(true);
          setFormData(initialFormData);
          setErrors({});
        } else {
          setErrors(result.errors ?? {});
          setServerError(result.message ?? "");
        }
      } catch {
        setServerError(text.sendError);
      }
    });
  }

  return (
    <section className="contact-form-section section" id="contact-form">
      <div className="container">
        <div className="contact-form-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{renderAccent(text.heading, (s, k) => <span key={k} className="green-text">{s}</span>)}</h2>

          <p>{text.description}</p>
        </div>

        <div className="contact-form-layout">
          <div className="contact-form-card">
            <div className="contact-form-card-heading">
              <div className="contact-form-heading-icon">
                <MessageSquare size={22} />
              </div>

              <div>
                <h3>{text.cardTitle}</h3>
                <p>{text.cardNote}</p>
              </div>
            </div>

            {submitted && (
              <div className="contact-form-success" role="status">
                <CheckCircle2 size={20} />
                <div>
                  <strong>{text.successTitle}</strong>
                  <p>{text.successText}</p>
                </div>
              </div>
            )}

            {serverError && (
              <p className="contact-form-error" role="alert">
                {serverError}
              </p>
            )}

            <form onSubmit={handleSubmit} noValidate aria-busy={sending}>
              {/* Honeypot: hidden from people and screen readers; bots fill it in. */}
              <div className="contact-hp" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              <div className="contact-form-grid">
                <div className="contact-form-field">
                  <label htmlFor="contact-name">
                    {text.nameLabel} <span>*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    placeholder={text.namePlaceholder}
                    value={formData.name}
                    onChange={(event) =>
                      handleChange("name", event.target.value)
                    }
                    aria-invalid={Boolean(errors.name)}
                  />

                  {errors.name && (
                    <small className="contact-field-error">
                      {errors.name}
                    </small>
                  )}
                </div>

                <div className="contact-form-field">
                  <label htmlFor="contact-email">
                    {text.emailLabel} <span>*</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    placeholder={text.emailPlaceholder}
                    value={formData.email}
                    onChange={(event) =>
                      handleChange("email", event.target.value)
                    }
                    aria-invalid={Boolean(errors.email)}
                  />

                  {errors.email && (
                    <small className="contact-field-error">
                      {errors.email}
                    </small>
                  )}
                </div>

                <div className="contact-form-field">
                  <label htmlFor="contact-subject">
                    {text.subjectLabel} <span>*</span>
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    placeholder={text.subjectPlaceholder}
                    value={formData.subject}
                    onChange={(event) =>
                      handleChange("subject", event.target.value)
                    }
                    aria-invalid={Boolean(errors.subject)}
                  />

                  {errors.subject && (
                    <small className="contact-field-error">
                      {errors.subject}
                    </small>
                  )}
                </div>

                <div className="contact-form-field">
                  <label htmlFor="contact-inquiry-type">
                    {text.inquiryLabel} <span>*</span>
                  </label>

                  <select
                    id="contact-inquiry-type"
                    value={formData.inquiryType}
                    onChange={(event) =>
                      handleChange("inquiryType", event.target.value)
                    }
                    aria-invalid={Boolean(errors.inquiryType)}
                  >
                    <option value="">{text.inquiryPlaceholder}</option>

                    {inquiryTypes.map((type, i) => (
                      <option key={type} value={type}>
                        {text.inquiryTypes[i] || type}
                      </option>
                    ))}
                  </select>

                  {errors.inquiryType && (
                    <small className="contact-field-error">
                      {errors.inquiryType}
                    </small>
                  )}
                </div>

                <div className="contact-form-field contact-form-full">
                  <label htmlFor="contact-message">
                    {text.messageLabel} <span>*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    rows={6}
                    maxLength={CONTACT_LIMITS.messageMax}
                    placeholder={text.messagePlaceholder}
                    value={formData.message}
                    onChange={(event) =>
                      handleChange("message", event.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                  />

                  <div className="contact-message-footer">
                    {errors.message ? (
                      <small className="contact-field-error">
                        {errors.message}
                      </small>
                    ) : (
                      <small>{text.messageHint}</small>
                    )}

                    <small>
                      {formData.message.length}/{CONTACT_LIMITS.messageMax}
                    </small>
                  </div>
                </div>

                <div className="contact-form-full">
                  <label className="contact-consent">
                    <input
                      type="checkbox"
                      checked={formData.consent}
                      onChange={(event) =>
                        handleChange("consent", event.target.checked)
                      }
                      aria-invalid={Boolean(errors.consent)}
                    />

                    <span>{text.consent}</span>
                  </label>

                  {errors.consent && (
                    <small className="contact-field-error">
                      {errors.consent}
                    </small>
                  )}
                </div>
              </div>

              <button type="submit" className="contact-submit-button" disabled={sending}>
                {sending ? text.sending : text.submit}
                <Send size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
