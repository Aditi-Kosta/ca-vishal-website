import type { Metadata } from "next";
import { Geist, Fraunces } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { AnimationController } from "@/components/providers/animation-controller";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingActions } from "@/components/shared/floating-actions";
import { FirebaseAnalytics } from "@/components/providers/firebase-analytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Chartered Accountant | Tax, GST, Audit & Advisory`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Chartered Accountant for businesses and individuals — GST and income tax filing, company setup, audit, and tax planning. Clear answers, deadlines handled personally.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    description:
      "Chartered Accountant — tax and GST compliance, business setup, audit and assurance, and financial advisory.",
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: { "@type": "PostalAddress", addressCountry: "IN" },
    openingHours: "Mo-Sa 10:30-19:00",
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll>
          <Navbar />
          <main id="main" tabIndex={-1}  className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingActions />
          <AnimationController />
        </SmoothScroll>
        <FirebaseAnalytics />
      </body>
    </html>
  );
}
