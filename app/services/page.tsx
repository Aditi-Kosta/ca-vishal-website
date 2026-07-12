
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/lib/services";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { CtaBand } from "@/components/shared/cta-band";
import type { Service } from "@/lib/services";
import { HashScroll } from "@/components/shared/hash-scroll";


export const metadata: Metadata = {
  title: "Services — Tax, GST, Company Setup, Audit & Advisory | CA Vishal",
  description:
    "Chartered Accountant services for businesses and individuals: GST and income tax compliance, company and LLP setup, statutory audit, and tax planning.",
  openGraph: {
    title: "CA Vishal — Services",
    description:
      "GST, income tax, company setup, audit, and tax planning — for businesses and individuals.",
    type: "website",
  },
};

const businessServices = services.filter((s) => s.audience !== "personal");
const personalServices = services.filter((s) => s.audience !== "business");


export default function ServicesPage() {
  
  return (
    <>
      <HashScroll />
      <section className="pb-14 pt-36 sm:pt-44">
        <div className="container-site">
          <p
            data-hero-item
            className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-700"
          >
            Services
          </p>
          <h1
            data-hero-item
            className="mt-4 max-w-[20ch] font-display text-4xl font-medium tracking-tight text-ink-950 sm:text-5xl text-balance"
          >
            Everything, handled personally.
          </h1>
          <p data-hero-item className="mt-5 max-w-xl text-lg leading-relaxed">
            Scoped clearly and delivered on time. Pick the side that sounds like
            you — or just describe your situation and I&rsquo;ll point you right.
          </p>
          <div data-hero-item className="mt-8 flex flex-wrap gap-2">
            <a
              href="#business"
              className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-900 transition-colors hover:border-ink-900/20"
            >
              For businesses
            </a>
            <a
              href="#personal"
              className="rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-ink-900 transition-colors hover:border-ink-900/20"
            >
              For individuals
            </a>
          </div>
        </div>
      </section>

      <ServiceGroup
        id="business"
        title="For your business"
        subtitle="From incorporation to audit — the finance layer of a well-run business."
        items={businessServices}
      />
      <ServiceGroup
        id="personal"
        title="For you personally"
        subtitle="Your taxes, planned and filed by someone who knows your full picture."
        items={personalServices}
        muted
      />

      <section className="py-20">
        <div className="container-site" data-reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-cream-100 p-8 sm:p-10 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-medium text-ink-950">
                Not sure which one you need?
              </h2>
              <p className="mt-2 max-w-lg">
                Describe your situation on WhatsApp — I&rsquo;ll tell you exactly
                what you need, and what you don&rsquo;t.
              </p>
            </div>
            <WhatsAppButton
              message="Hi Vishal, I'm not sure which service I need. Here's my situation:"
              cta="services-unsure"
              size="lg"
              className="shrink-0"
            />
          </div>
        </div>
      </section>

      <CtaBand
        title="One conversation is all it takes to get oriented."
        message="Hi Vishal, I'd like to discuss my requirements."
        cta="services-final"
      />
    </>
  );
}

function ServiceGroup({
  id,
  title,
  subtitle,
  items,
  muted,
}: {
  id: string;
  title: string;
  subtitle: string;
  items: Service[];
  muted?: boolean;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 py-20 sm:py-24 ${muted ? "bg-cream-100/60" : ""}`}
    >
      <div className="container-site">
        <div data-reveal className="max-w-2xl">
          <h2 className="font-display text-3xl font-medium tracking-tight text-ink-950 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed">{subtitle}</p>
        </div>
        <div data-reveal data-reveal-stagger className="mt-10 space-y-6">
          {items.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group grid gap-6 rounded-2xl border border-line bg-white p-8 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-ink-900/15 hover:shadow-md md:grid-cols-[auto_1fr_auto] md:items-center"
            >
              <span className="grid size-11 place-items-center rounded-lg bg-accent-50 text-accent-700">
                <service.icon className="size-5" />
              </span>
              <span>
                <h3 className="text-xl font-semibold text-ink-950">
                  {service.name}
                </h3>
                <p className="mt-1.5 leading-relaxed">{service.promise}</p>
                <span className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
                  {service.cardBullets.map((b) => (
                    <span key={b} className="flex items-center gap-1.5">
                      <Check aria-hidden="true" className="size-3.5 text-accent-600" />
                      {b}
                    </span>
                  ))}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-700">
                See details
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
