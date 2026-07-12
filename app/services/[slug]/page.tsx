import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { services, getService } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProcessSteps } from "@/components/shared/process-steps";
import { FaqAccordion } from "@/components/shared/faq-accordion";
import { CtaBand } from "@/components/shared/cta-band";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const title = `${service.name} — CA Vishal`;
  const description = `${service.promise} ${service.hero.intro}`.slice(0, 160);
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `${siteConfig.url}/services/${slug}`,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Mini-hero */}
      <section className="pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="container-site max-w-3xl">
          <p
            data-hero-item
            className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-700"
          >
            Services / {service.name}
          </p>
          <h1
            data-hero-item
            className="mt-4 max-w-[18ch] font-display text-4xl font-medium leading-[1.08] tracking-tight text-ink-950 sm:text-5xl text-balance"
          >
            {service.hero.h1}
          </h1>
          <p data-hero-item className="mt-5 text-lg leading-relaxed">
            {service.hero.intro}
          </p>
          <div data-hero-item className="mt-8">
            <WhatsAppButton
              message={service.hero.prefill}
              cta={`service-${service.slug}-hero`}
              size="lg"
            />
          </div>
          <p data-hero-item className="mt-5 text-sm text-mute">
            Replies within a few working hours · ICAI Member No.{" "}
            {siteConfig.icaiMembership}
          </p>
        </div>
      </section>

      {/* Who this is for */}
      <section className="bg-cream-100/60 py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading title="Who this is for" />
          <ul
            data-reveal
            data-reveal-stagger
            className="mt-10 grid gap-4 md:grid-cols-2"
          >
            {service.whoFor.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 shadow-xs"
              >
                <Check className="mt-1 size-4 shrink-0 text-accent-600" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What's included */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading
            title="What's included"
            subtitle="Concrete deliverables — not a vague menu."
          />
          <ul
            data-reveal
            data-reveal-stagger
            className="mt-10 grid gap-x-10 gap-y-4 sm:grid-cols-2"
          >
            {service.included.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-accent-50">
                  <Check className="size-3 text-accent-700" />
                </span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-cream-100/60 py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading title="How it works" />
          <ProcessSteps steps={service.process} />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24">
        <div className="container-site max-w-3xl">
          <SectionHeading title="Common questions" align="center" />
          <div data-reveal className="mt-10">
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title={service.cta.title}
        subtitle={service.cta.subtitle}
        message={service.hero.prefill}
        cta={`service-${service.slug}-final`}
      />
    </>
  );
}