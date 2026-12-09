
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
      <body>{children}</body>
    </html>
  );
}
