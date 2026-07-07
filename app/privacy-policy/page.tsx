import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How this website handles your personal information.",
};

// TODO: have this reviewed by counsel before launch.
export default function PrivacyPolicyPage() {
  return (
    <section className="pb-24 pt-36 sm:pt-44">
      <div className="container-site max-w-[65ch]">
        <h1 className="font-display text-4xl font-medium tracking-tight text-ink-950">
          Privacy Policy
        </h1>
        <div className="mt-8 space-y-5 leading-relaxed">
          <p>
            This website collects personal information only when you choose to
            provide it — through the enquiry form (name, phone number, optional
            email, and your message) or by contacting {siteConfig.name} directly
            on WhatsApp, phone, or email.
          </p>
          <p>
            Information you share is used solely to respond to your enquiry and
            to provide professional services you engage. It is not sold,
            rented, or shared with third parties for marketing purposes.
          </p>
          <p>
            Documents and data shared in the course of a professional
            engagement are handled confidentially under the ICAI code of
            conduct.
          </p>
          <p>
            This website does not use advertising trackers. Basic, anonymized
            analytics may be used to understand how the site is used.
          </p>
          <p>
            To request correction or deletion of your information, write to{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-accent-700 underline underline-offset-2"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
