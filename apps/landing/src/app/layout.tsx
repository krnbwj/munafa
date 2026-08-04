import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "Munafa — Personalized discounts by Zyuga",
  description:
    "Open-source AI harness that watches add-to-cart and delivers engine-bounded discount codes before buyer's remorse wins.",
  metadataBase: new URL("https://munafa.zyuga.ai"),
  openGraph: {
    title: "Munafa by Zyuga",
    description: "Personalized discounts for D2C, ecommerce & quick commerce — open source.",
    url: "https://munafa.zyuga.ai",
    siteName: "Munafa",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
