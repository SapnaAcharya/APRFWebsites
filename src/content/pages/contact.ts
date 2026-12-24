/*
 * Default wording for the Contact page (copied word for word from the
 * components). Admins edit it in Admin → Page wording → Contact; saved
 * edits are stored as SiteContent "page.contact.<path>" and replace these.
 * The address, phone, email and website are in Admin → Site details.
 * Form field labels and error messages stay in ContactForm.tsx.
 * Text markers: *text* = accent colour, a new line = line break.
 */
export const CONTACT_TEXT_PREFIX = "page.contact";

export const contactText = {
  hero: {
    label: "CONNECT WITH APRF",
    heading: "Let’s Connect.\n*Let’s Create Impact.*",
    description:
      "Connect with the APRF team in Kathmandu for research inquiries, consulting partnerships, media requests, or event collaborations. Reach out to discuss how we can work together to turn empirical evidence into impactful public policy.",
    primaryAction: "Send an Inquiry",
    secondaryAction: "Explore Contact Details",
    keywords: ["Research", "Dialogue", "Collaboration"],
    breadcrumb: "Contact",
    breadcrumbHome: "Home",
    scrollCue: "SCROLL TO EXPLORE",
    // read out by screen readers for the scroll cue
    scrollCueLabel: "Scroll to contact introduction",
  },
  intro: {
    label: "HOW CAN WE CONNECT?",
    heading: "Every Meaningful Connection *Starts with a Conversation.*",
    description:
      "At APRF, we welcome conversations that encourage research, strengthen collaboration, and support informed policy discussions. Whether you represent an institution, work in research, or simply want to learn more about our activities, we invite you to get in touch.",
    areas: [
      {
        title: "Research Inquiries",
        description:
          "Connect with us regarding research activities, policy areas, publications, and evidence-based insights.",
      },
      {
        title: "Institutional Collaboration",
        description:
          "Explore opportunities for institutional partnerships, joint research initiatives, and knowledge exchange.",
      },
      {
        title: "Policy Dialogue",
        description:
          "Engage with us in conversations, discussions, and initiatives focused on policy and sustainable development.",
      },
    ],
    // New wording, pending APRF approval.
    linkText: "Write to us about this",
  },
  details: {
    label: "GET IN TOUCH",
    heading: "We're Here to *Hear From You.*",
    description:
      "Whether you have a question, a research inquiry, or an opportunity to collaborate, use the contact information below to connect with APRF.",
    addressLabel: "Office Address",
    addressTitle: "Visit Our Office",
    phoneLabel: "Phone Number",
    phoneTitle: "Give Us a Call",
    emailLabel: "Email Address",
    emailTitle: "Send Us an Email",
    websiteLabel: "Website",
    // New wording, pending APRF approval.
    websiteTitle: "Visit Our Website",
    // Shown only when office hours are set (Admin → Contact → Office hours and map).
    hoursLabel: "Office Hours",
    hoursTitle: "When to Reach Us",
  },
  // Shown only when the office map position is set (Admin → Contact → Office hours and map).
  location: {
    label: "FIND OUR LOCATION",
    heading: "Let's Meet and *Connect.*",
    description:
      "We welcome opportunities for in-person conversations, institutional engagement, and meaningful collaboration. Find our office location and plan your visit.",
    mapCaption: "APRF Office Location",
    cardEyebrow: "VISIT APRF",
    cardTitle: "Our Office",
    addressLabel: "ADDRESS",
    hoursLabel: "OFFICE HOURS",
    note: "Please confirm the office address and availability before planning an in-person visit.",
    directionsLabel: "Get Directions",
  },
  form: {
    label: "SEND US A MESSAGE",
    heading: "Let's Start a *Conversation.*",
    description:
      "Have a question, research inquiry, or collaboration idea? Share your message with us using the form below.",
    cardTitle: "Send an Inquiry",
    cardNote: "Fields marked with * are required.",
    // New wording, pending APRF approval.
    successTitle: "Thank you. Your message has been sent.",
    successText: "We have received your inquiry and will reply by email.",
    consent: "I agree to the use of my submitted information for responding to this inquiry.",
    submit: "Submit Inquiry",
    nameLabel: "Full Name",
    namePlaceholder: "Enter your full name",
    emailLabel: "Email Address",
    emailPlaceholder: "you@example.com",
    subjectLabel: "Subject",
    subjectPlaceholder: "What is your inquiry about?",
    inquiryLabel: "Inquiry Type",
    inquiryPlaceholder: "Select inquiry type",
    // The names shown for the six inquiry types, in this order: General,
    // Research, Institutional Collaboration, Policy Dialogue, Publication,
    // Other. The inbox keeps the standard name, so renaming one here does
    // not split old and new messages.
    inquiryTypes: [
      "General Inquiry",
      "Research Inquiry",
      "Institutional Collaboration",
      "Policy Dialogue",
      "Publication Inquiry",
      "Other",
    ],
    messageLabel: "Your Message",
    messagePlaceholder: "Write your message here...",
    messageHint: "Minimum 10 characters",
    sending: "Sending…",
    sendError: "Your message could not be sent. Please try again, or email us directly.",
  },
};

export type ContactText = typeof contactText;
