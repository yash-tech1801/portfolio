import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteStarfield } from "@/components/layout/site-starfield";
import { pageMetadata } from "@/lib/site-metadata";
import "./globals.css";
import "./hero.css";
import "./chapters.css";
import "./work.css";
import "./journey.css";
import "./manifesto.css";
import "./playground.css";
import "./contact.css";

export const metadata: Metadata = {
  ...pageMetadata("YASH. | Yash Vardhan Trivedi", "Yash Vardhan Trivedi, AI-powered full-stack developer.", "/"),
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteStarfield />
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
