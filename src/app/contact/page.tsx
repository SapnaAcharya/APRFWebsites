
import ContactHero from "@/components/contact/ContactHero";
import ContactIntroduction from "@/components/contact/ContactIntroduction";
import ContactInformation from "@/components/contact/ContactInformation";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact Us | APRF",
  description:
    "Connect with APRF for research inquiries, policy dialogue, and institutional collaboration.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactIntroduction />
      <ContactInformation />
      <ContactForm />
    </>
  );
}
