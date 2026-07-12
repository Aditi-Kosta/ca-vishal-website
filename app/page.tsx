import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Store, UserRound, Check } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Chartered Accountant | Tax, GST, Audit & Advisory`,
  description:
    "Chartered Accountant for businesses and individuals — GST and income tax filing, company setup, audit, and tax planning. Clear answers, deadlines handled personally.",
  openGraph: {
    title: `${siteConfig.name} — Chartered Accountant`,
    description:
      "GST, income tax, company setup, audit, and tax planning — handled personally.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_IN",
    type: "website",
  },
};
import { SectionHeading } from "@/components/shared/section-heading";
import { ProcessSteps } from "@/components/shared/process-steps";
import { CtaBand } from "@/components/shared/cta-band";
import { buttonClasses } from "@/components/ui/button";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CredentialsStrip />
      <AudienceSplit />
      <ServicesOverview />
      <WhyVishal />
      <Engagement />
      <CtaBand
        title="Let's take finances off your worry list."
        subtitle="A quick chat costs nothing — and usually saves a lot."
        message="Hi Vishal, I found your website and would like to discuss my requirements."
        cta="home-final"
      />
    </>
  );
}

function Hero() {
  return (
    <section className="pb-20 pt-36 sm:pb-24 sm:pt-44">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p
            data-hero-item
            className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-700"
          >
            Chartered Accountant · India
          </p>
          <h1
            data-hero-item
            className="mt-4 max-w-[20ch] font-display text-4xl font-medium leading-[1.05] tracking-tight text-ink-950 sm:text-5xl lg:text-[3.5rem] text-balance"
          >
            Your finances, handled by someone who actually picks up the phone.
          </h1>
          <p data-hero-item className="mt-6 max-w-xl text-lg leading-relaxed">
            I&rsquo;m {siteConfig.name}. For {siteConfig.stats.yearsInPractice}+
            years I&rsquo;ve helped founders, business owners, and working
            professionals stay compliant, save tax, and make confident financial
            decisions — with straight answers and no jargon.
          </p>
          <div data-hero-item className="mt-9 flex flex-wrap items-center gap-3">
            <WhatsAppButton
              message="Hi Vishal, I found your website and would like to discuss my requirements."
              cta="hero"
              size="lg"
            />
            <Link href="/services" className={buttonClasses("secondary", "lg")}>
              Explore services
            </Link>
          </div>
          <p data-hero-item className="mt-5 text-sm text-mute">
            Replies within a few working hours · ICAI Member No.{" "}
            {siteConfig.icaiMembership}
          </p>
        </div>

        {/* Portrait — replace with next/image once the photoshoot lands (§6.5) */}
        <div data-hero-portrait className="relative mx-auto w-full max-w-sm">
          <div
            data-parallax="-5"
            className="relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-2xl border border-line bg-cream-100 shadow-xs"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgb(14_159_110/0.08),transparent_60%)]"
            />
            <p className="select-none pb-10 font-display text-8xl font-semibold text-ink-950/10">
              CV
            </p>
            <p className="absolute bottom-4 left-1/2 w-max -translate-x-1/2 text-xs text-mute">
              Portrait of {siteConfig.name}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CredentialsStrip() {
  const items = [
    `ICAI Member since ${siteConfig.icaiMemberSince}`,
    `${siteConfig.stats.yearsInPractice}+ years in practice`,
    "Serving clients across India",
    `${siteConfig.stats.returnsPerYear}+ returns filed yearly`,
  ];
  return (
    <div className="border-y border-line bg-cream-100">
      <ul className="container-site grid grid-cols-2 gap-x-6 gap-y-3 py-5 text-sm md:flex md:items-center md:justify-between">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-3">
            {i > 0 && (
              <span aria-hidden="true" className="hidden text-line md:inline">
                ·
              </span>
            )}
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

const audienceCards = [
  {
    icon: Store,
    title: "For your business",
    body: "GST, incorporation, audit, and a CA who understands how founders think.",
    items: [
      "GST & tax compliance",
      "Company / LLP setup",
      "Audit & assurance",
      "Virtual CFO & advisory",
    ],
    href: "/services#business",
  },
  {
    icon: UserRound,
    title: "For you personally",
    body: "ITR filing, tax planning, and notices — sorted without the stress.",
    items: [
      "Income tax returns",
      "Tax planning",
      "Notice replies",
      "Investments & capital gains",
    ],
    href: "/services#personal",
  },
];

function AudienceSplit() {
  return (
    <section className="py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading title="What brings you here?" align="center" />
        <div
          data-reveal
          data-reveal-stagger
          className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8"
        >
          {audienceCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group flex min-h-60 flex-col rounded-2xl border border-line bg-white p-8 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-ink-900/15 hover:shadow-md"
            >
              <span className="grid size-11 place-items-center rounded-lg bg-accent-50 text-accent-700">
                <card.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-ink-950">
                {card.title}
              </h3>
              <p className="mt-2 leading-relaxed">{card.body}</p>
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                {card.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="size-3.5 text-accent-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-accent-700">
                See how I can help
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesOverview() {
  return (
    <section className="bg-cream-100/60 py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading
          eyebrow="Services"
          title="Four ways I can help"
          subtitle="Focused service lines, not a hundred-item menu. Each one handled personally."
        />
        <div
          data-reveal
          data-reveal-stagger
          className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8"
        >
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group flex flex-col rounded-2xl border border-line bg-white p-8 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-ink-900/15 hover:shadow-md"
            >
              <span className="grid size-11 place-items-center rounded-lg bg-accent-50 text-accent-700">
                <service.icon className="size-5" />
              </span>
              <h3 className="mt-5 text-xl font-semibold text-ink-950">
                {service.name}
              </h3>
              <p className="mt-2 leading-relaxed">{service.promise}</p>
              <ul className="mt-5 space-y-2 text-sm">
                {service.cardBullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-accent-600" />
                    {b}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-accent-700">
                Learn more
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyVishal() {
  const stats = [
    {
      value: siteConfig.stats.yearsInPractice,
      suffix: "+",
      label: "years in practice",
    },
    {
      value: siteConfig.stats.returnsPerYear,
      suffix: "+",
      label: "returns filed every year",
    },
    {
      value: siteConfig.stats.businessesServed,
      suffix: "+",
      label: "businesses served",
    },
    {
      value: siteConfig.stats.serviceLines,
      suffix: "",
      label: "service lines, one CA",
    },
  ];
  const differentiators = [
    {
      lead: "One CA, start to finish.",
      body: "You talk to me — not a junior who changes every quarter.",
    },
    {
      lead: "Deadlines are my job, not yours.",
      body: "Proactive reminders before every due date, not panicked calls on it.",
    },
    {
      lead: "Advice in plain language.",
      body: "You'll understand every filing you sign.",
    },
  ];

  return (
    <section className="py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading title="Why clients stay for years" />
        <div className="mt-12 grid gap-14 lg:grid-cols-2 lg:gap-10">
          <div data-reveal data-reveal-stagger className="space-y-8">
            {differentiators.map((d) => (
              <div key={d.lead}>
                <h3 className="text-lg font-semibold text-ink-950">{d.lead}</h3>
                <p className="mt-1.5 leading-relaxed">{d.body}</p>
              </div>
            ))}
          </div>
          <div
            data-reveal
            data-reveal-stagger
            className="grid grid-cols-2 content-center gap-8"
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-5xl font-medium tracking-tight text-ink-950 tabular-nums">
                  <span data-countup={stat.value}>
                    {stat.value.toLocaleString("en-IN")}
                  </span>
                  {stat.suffix}
                </p>
                <p className="mt-1.5 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Engagement() {
  return (
    <section className="bg-cream-100/60 py-24 sm:py-28">
      <div className="container-site">
        <SectionHeading
          title="Getting started is simple"
          subtitle="No forms, no gatekeeping — describe your situation and we go from there."
        />
        <ProcessSteps
          steps={[
            {
              title: "Say hello",
              body: "WhatsApp or call — tell me what you need in your own words.",
            },
            {
              title: "Get a clear plan",
              body: "Scope and timeline agreed upfront. No surprises.",
            },
            {
              title: "Relax",
              body: "I handle the filings, keep you posted, and flag what's coming next.",
            },
          ]}
        />
        <div data-reveal className="mt-12">
          <WhatsAppButton
            message="Hi Vishal, I'd like to get started — here's my situation:"
            cta="home-process"
            size="lg"
          />
        </div>
      </div>
    </section>
  );
}