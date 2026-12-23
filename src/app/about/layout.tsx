import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getImageSlots } from "@/lib/db/queries";
import "./about.css";

export default async function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // the photo behind the Mission, Vision and Core Pillars pages (Admin → About us → Photos)
  const slots = await getImageSlots();
  const banner = { "--about-banner": `url(${JSON.stringify(slots["about.banner"].src)})` } as React.CSSProperties;

  return (
    <>
      <Navbar />
      <main className="about-page" style={banner}>{children}</main>
      <Footer />
    </>
  );
}
