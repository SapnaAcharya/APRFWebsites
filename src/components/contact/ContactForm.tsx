
"use client";

import { useState, type FormEvent } from "react";
import {
  Send,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const inquiryTypes = [
  "General Inquiry",
  "Research Inquiry",
  "Institutional Collaboration",
  "Policy Dialogue",
  "Publication Inquiry",
  "Other",
];

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  inquiryType: string;
  message: string;
  consent: boolean;
}

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  inquiryType: "",
  message: "",
  consent: false,
};

export default function ContactForm() {
  const [formData, setFormData] =
    useState<ContactFormData>(initialFormData);

  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormData, string>>
  >({});

  const [submitted, setSubmitted] = useState(false);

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
  }

  function validateForm() {
    const newErrors: Partial<
      Record<keyof ContactFormData, string>
    > = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your full name.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email address.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.inquiryType) {
      newErrors.inquiryType = "Please select an inquiry type.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message =
        "Your message must contain at least 10 characters.";
    }

    if (!formData.consent) {
      newErrors.consent =
        "Please confirm that you agree to submit your information.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validateForm()) {
      setSubmitted(false);
      return;
    }

    // Frontend demonstration only.
    // Connect this form to the API/database in a later stage.
    setSubmitted(true);
    setFormData(initialFormData);
    setErrors({});
  }

  return (
    <section className="contact-form-section section" id="contact-form">
      <div className="container">
        <div className="contact-form-heading">
          <span className="section-label">SEND US A MESSAGE</span>

          <h2 className="section-heading">
            Let&apos;s Start a
            <span className="green-text"> Conversation.</span>
          </h2>

          <p>
            Have a question, research inquiry, or collaboration idea?
            Share your message with us using the form below.
          </p>
        </div>

        <div className="contact-form-layout">
          <div className="contact-form-card">
            <div className="contact-form-card-heading">
              <div className="contact-form-heading-icon">
                <MessageSquare size={22} />
              </div>

              <div>
                <h3>Send an Inquiry</h3>
                <p>Fields marked with * are required.</p>
              </div>
            </div>

            {submitted && (
              <div className="contact-form-success" role="status">
                <CheckCircle2 size={20} />
                <div>
                  <strong>Form demonstration completed.</strong>
                  <p>
                    Your information passed frontend validation.
                    No message has been sent or stored yet.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="contact-form-grid">
                <div className="contact-form-field">
                  <label htmlFor="contact-name">
                    Full Name <span>*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Enter your full name"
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
                    Email Address <span>*</span>
                  </label>

                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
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
                    Subject <span>*</span>
                  </label>

                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="What is your inquiry about?"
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
                    Inquiry Type <span>*</span>
                  </label>

                  <select
                    id="contact-inquiry-type"
                    value={formData.inquiryType}
                    onChange={(event) =>
                      handleChange("inquiryType", event.target.value)
                    }
                    aria-invalid={Boolean(errors.inquiryType)}
                  >
                    <option value="">Select inquiry type</option>

                    {inquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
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
                    Your Message <span>*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    rows={6}
                    maxLength={5000}
                    placeholder="Write your message here..."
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
                      <small>Minimum 10 characters</small>
                    )}

                    <small>
                      {formData.message.length}/5000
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

                    <span>
                      I agree to the use of my submitted information
                      for responding to this inquiry.
                    </span>
                  </label>

                  {errors.consent && (
                    <small className="contact-field-error">
                      {errors.consent}
                    </small>
                  )}
                </div>
              </div>

              <button type="submit" className="contact-submit-button">
                Submit Inquiry
                <Send size={17} />
              </button>
            </form>
          </div>

          <aside className="contact-form-aside">
            <div className="contact-aside-icon">
              <ShieldCheck size={27} />
            </div>

            <span className="contact-aside-label">
              YOUR INQUIRY MATTERS
            </span>

            <h3>
              Every Conversation
              <br />
              Can Lead to
              <span> Meaningful Change.</span>
            </h3>

            <p>
              We welcome thoughtful questions, new perspectives,
              research interests, and opportunities to work together
              toward evidence-informed policy discussions.
            </p>

            <div className="contact-aside-divider" />

            <div className="contact-aside-points">
              <div>
                <CheckCircle2 size={18} />
                <span>Research-related inquiries</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>Institutional partnerships</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>Policy discussions and engagement</span>
              </div>
            </div>

            <a href="#contact-information" className="contact-aside-link">
              View Contact Information
              <ArrowRight size={17} />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
