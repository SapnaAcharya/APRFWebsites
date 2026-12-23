/*
 * Contact form rules, shared by the form (browser) and the server action,
 * so both check exactly the same things.
 */

export const INQUIRY_TYPES = [
  "General Inquiry",
  "Research Inquiry",
  "Institutional Collaboration",
  "Policy Dialogue",
  "Publication Inquiry",
  "Other",
] as const;

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 120,
  emailMax: 254,
  subjectMax: 200,
  messageMin: 10,
  messageMax: 5000,
} as const;

export type ContactFields = {
  name: string;
  email: string;
  subject: string;
  inquiryType: string;
  message: string;
  consent: boolean;
};

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Checks the form; returns an error message per field (empty when valid). */
export function validateContact(data: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  const name = data.name.trim();
  const email = data.email.trim();
  const subject = data.subject.trim();
  const message = data.message.trim();

  if (!name) errors.name = "Please enter your full name.";
  else if (name.length < CONTACT_LIMITS.nameMin) errors.name = "Name must contain at least 2 characters.";
  else if (name.length > CONTACT_LIMITS.nameMax) errors.name = `Name must be at most ${CONTACT_LIMITS.nameMax} characters.`;

  if (!email) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(email) || email.length > CONTACT_LIMITS.emailMax) errors.email = "Please enter a valid email address.";

  if (!subject) errors.subject = "Please enter a subject.";
  else if (subject.length > CONTACT_LIMITS.subjectMax) errors.subject = `Subject must be at most ${CONTACT_LIMITS.subjectMax} characters.`;

  if (!(INQUIRY_TYPES as readonly string[]).includes(data.inquiryType)) errors.inquiryType = "Please select an inquiry type.";

  if (!message) errors.message = "Please enter your message.";
  else if (message.length < CONTACT_LIMITS.messageMin) errors.message = "Your message must contain at least 10 characters.";
  else if (message.length > CONTACT_LIMITS.messageMax) errors.message = `Your message must be at most ${CONTACT_LIMITS.messageMax} characters.`;

  if (!data.consent) errors.consent = "Please confirm that you agree to submit your information.";

  return errors;
}
