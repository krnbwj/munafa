import type { Metadata } from "next";
import "../styles/globals.css";
import { Shell } from "../components/Shell";

export const metadata: Metadata = {
  title: "Munafa Dashboard",
  description: "Operate workflows, channels, LLM keys, and loyalty tiers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
