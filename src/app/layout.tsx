import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { TraceBackground } from "@/components/TraceBackground";
import { site } from "@/data/site";

export const viewport: Viewport = {
  themeColor: "#060a10",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Electronics & Communication Engineer · PCB Design · Embedded Systems`,
    template: `%s · ${site.name}`,
  },
  description:
    "Portfolio of Tejashvi Raj, an Electronics & Communication Engineer working on PCB design, embedded systems, sensor interfacing and hardware development — including the main controller PCB I designed for a Radiant Cooling System during my Seisou Labs internship.",
  keywords: ["Tejashvi Raj", "PCB design", "KiCad", "embedded systems", "ESP32", "sensor interfacing", "electronics engineer", "hardware development"],
  authors: [{ name: site.name, url: site.linkedin }],
  openGraph: {
    type: "website",
    title: `${site.name} — From Circuit Design to Real-World Hardware`,
    description: "PCB design, embedded systems and sensor interfacing — from schematic to fabrication-ready files.",
    images: [{ url: "/og-new.jpg", width: 1200, height: 630, alt: "Multi-sensor interface PCB designed by Tejashvi Raj" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Electronics & Communication Engineer",
  email: `mailto:${site.email}`,
  url: site.url,
  sameAs: [site.github, site.linkedin],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology" },
  knowsAbout: ["PCB design", "Embedded systems", "KiCad", "ESP32", "Sensor interfacing", "Instrumentation"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        <TraceBackground />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
