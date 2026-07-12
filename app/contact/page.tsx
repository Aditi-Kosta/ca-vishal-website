import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig, waLink } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/shared/whatsapp-button";
import { SectionHeading } from "@/components/shared/section-heading";
import { EnquiryForm } from "@/components/shared/enquiry-form";
import { FaqAccordion } from "@/components/shared/faq-accordion";

export const metadata: Metadata = {
  title: "Contact — CA Vishal",
  description:
    "Reach CA Vishal on WhatsApp, phone, or email — or send an enquiry and get a reply within one business day.",
  openGraph: {
    title: "Contact CA Vishal",
    description:
      "Reach CA Vishal on WhatsApp, phone, or email — or send an enquiry and get a reply within one business day.",
    type: "website",
  },
};

const faqs = [
  {
    q: "What are your working hours?",
    a: `${siteConfig.hours}. WhatsApp messages sent outside hours are answered the next working morning.`,
  },
  {
    q: "Do you work with clients in other cities?",
    a: "Yes — most engagements are fully digital. Documents move over WhatsApp or email, meetings happen on calls, and filings are electronic anyway.",
  },
  {
    q: "How do you handle my documents?",
    a: "Digitally and confidentially, under the ICAI code of conduct. You get organized copies of everything filed, every year.",
  },
  {
    q: "I already have a CA. Is switching complicated?",
    a: "Less than you'd think. Past filings are accessible online, and I handle the transition end to end — you just make the decision.",
  },
];

const methods = [
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: "Fastest — usually within a few hours",
    href: waLink("Hi Vishal, I'd like to discuss my requirements."),
    cta: "contact-wa",
  },
  {
    icon: Phone,
    label: "Phone",
    value: siteConfig.phoneDisplay,
    href: `tel:${siteConfig.phone}`,
    cta: "contact-call",
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    cta: "contact-email",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="pb-14 pt-36 sm:pt-44">
        <div className="container-site">
          <p
            data-hero-item
            className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-700"
          >
            Contact
          </p>
          <h1
            data-hero-item
            className="mt-4 font-display text-4xl font-medium tracking-tight text-ink-950 sm:text-5xl"
          >
            Let&rsquo;s talk.
          </h1>
          <p data-hero-item className="mt-5 max-w-xl text-lg leading-relaxed">
            WhatsApp is fastest. Call if it&rsquo;s urgent. The form works too —
            I reply within one business day.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div data-reveal data-reveal-stagger className="space-y-4">
            {methods.map((m) => (
              <a
                key={m.label}
                href={m.href}
                data-cta={m.cta}
                target={m.label === "WhatsApp" ? "_blank" : undefined}
                rel={m.label === "WhatsApp" ? "noopener noreferrer" : undefined}
                className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-ink-900/15 hover:shadow-md"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent-50 text-accent-700">
                  <m.icon className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold text-ink-950">
                    {m.label}
                  </span>
                  <span className="text-sm">{m.value}</span>
                </span>
              </a>
            ))}
            <div className="rounded-2xl border border-line bg-white p-5 shadow-xs">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-accent-50 text-accent-700">
                  <MapPin className="size-5" />
                </span>
                <address className="text-sm not-italic leading-relaxed">
                  <span className="mb-0.5 block text-base font-semibold text-ink-950">
                    Office
                  </span>
                  {siteConfig.address}
                </address>
              </div>
              <p className="mt-4 flex items-center gap-2 border-t border-line pt-4 text-sm">
                <Clock className="size-4 text-mute" />
                {siteConfig.hours}
              </p>
            </div>
          </div>

          <div data-reveal>
            <EnquiryForm />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-cream-100/60 py-20 sm:py-24">
        <div className="container-site max-w-3xl">
          <SectionHeading title="Quick answers" align="center" />
          <div data-reveal className="mt-10">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}