
import type { Metadata } from "next";
import "./globals.css";
import "./design-system.css"; // shared tokens + ui-* building blocks
import SmoothScroll from "@/components/motion/SmoothScroll";

export const metadata: Metadata = {
  // the site's public address, for full links to share pictures (optional)
  ...(process.env.SITE_URL ? { metadataBase: new URL(process.env.SITE_URL) } : {}),
  title: {
    default: "APRF | Apex Policy Research Foundation",
    template: "%s | APRF",
  },
  description:
    "Apex Policy Research Foundation — Evidence, Innovation and Sustainability for informed policy and sustainable development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
