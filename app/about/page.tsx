import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { SectionHeading } from "@/components/shared/section-heading";
import { CtaBand } from "@/components/shared/cta-band";

export const metadata: Metadata = {
  title: "About — CA Vishal",
  description:
    "The person behind the practice — CA Vishal's story, credentials, and how he works with clients.",
  openGraph: {
    title: "About CA Vishal — Chartered Accountant",
    description:
      "The person behind the practice — CA Vishal's story, credentials, and how he works with clients.",
    type: "profile",
  },
};

const timeline = [
  {
    year: `${siteConfig.icaiMemberSince}`,
    title: "Qualified as a Chartered Accountant",
    body: "Cleared the ICAI examinations and began practice with a simple observation: most clients don't need more expertise — they need expertise they can understand.",
  },
  {
    year: `${siteConfig.icaiMemberSince + 2}`,
    title: "Independent practice founded",
    body: "Started solo, deliberately. Every client gets the principal, not a process.",
  },
  {
    year: "Since then",
    title: "Four service lines, one standard",
    body: `Tax & GST, business setup, audit, and advisory — ${siteConfig.stats.businessesServed}+ businesses and hundreds of families served, with the same promise to each: you'll always know where you stand.`,
  },
];

const values = [
  {
    title: "Clarity over jargon",
    body: "If you can't explain a filing to the person signing it, you haven't finished the work.",
  },
  {
    title: "Proactive, not reactive",
    body: "Deadlines are tracked and flagged in advance. The panicked last-minute call should never come from your CA.",
  },
  {
    title: "Relationships over transactions",
    body: "The best financial advice comes from someone who has known your situation for years, not minutes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="container-site grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p
              data-hero-item
              className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-700"
            >
              About
            </p>
            <h1
              data-hero-item
              className="mt-4 max-w-[16ch] font-display text-4xl font-medium tracking-tight text-ink-950 sm:text-5xl text-balance"
            >
              The person behind the practice.
            </h1>
            <p data-hero-item className="mt-5 max-w-xl text-lg leading-relaxed">
              Chartered Accountant, {siteConfig.stats.yearsInPractice} years in
              practice, one promise: you&rsquo;ll always know where you stand.
            </p>
          </div>
          {/* Portrait — replace with next/image once the photoshoot lands (§6.5) */}
          <div data-hero-portrait className="relative mx-auto w-full max-w-sm">
            <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-2xl border border-line bg-cream-100 shadow-xs">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgb(14_159_110/0.08),transparent_60%)]"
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

      {/* Story */}
      <section className="bg-cream-100/60 py-20 sm:py-24">
        <div className="container-site max-w-[65ch]" data-reveal data-reveal-stagger>
          <p className="text-lg leading-relaxed">
            I became a CA because I liked the idea that behind every number is a
            decision someone has to live with. Early in practice, I noticed the
            same thing over and over: clients weren&rsquo;t confused because
            their finances were complicated — they were confused because nobody
            had ever explained anything to them in plain language.
          </p>
          <p className="mt-6 font-display text-2xl font-medium leading-snug text-ink-950">
            &ldquo;Every client gets the principal, not a process. That&rsquo;s
            the whole reason I practice solo.&rdquo;
          </p>
          <p className="mt-6 text-lg leading-relaxed">
            Today the practice covers tax and GST, business setup, audit, and
            advisory — for founders building their first company and for
            families filing their fifteenth return. The tools are modern (cloud
            accounting, fully digital document handling), but the model is
            deliberately old-fashioned: one accountable person who knows your
            name, your history, and your deadlines.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading title="The practice, in brief" />
          <ol
            data-reveal
            data-reveal-stagger
            className="relative mt-12 max-w-2xl space-y-10 border-l border-line pl-8"
          >
            {timeline.map((entry) => (
              <li key={entry.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.31rem] top-1.5 size-2.5 rounded-full bg-gold"
                />
                <p className="text-sm font-semibold uppercase tracking-wide text-mute">
                  {entry.year}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-ink-950">
                  {entry.title}
                </h3>
                <p className="mt-2 leading-relaxed">{entry.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream-100/60 py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading title="How I think about the work" />
          <div
            data-reveal
            data-reveal-stagger
            className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8"
          >
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-line bg-white p-8 shadow-xs"
              >
                <h3 className="text-lg font-semibold text-ink-950">{v.title}</h3>
                <p className="mt-2.5 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How I work */}
      <section className="py-20 sm:py-24">
        <div className="container-site max-w-[65ch]" data-reveal>
          <SectionHeading title="Working with me" />
          <div className="mt-8 space-y-5 leading-relaxed">
            <p>
              <strong className="font-semibold text-ink-950">
                Response times:
              </strong>{" "}
              WhatsApp messages get a reply within a few working hours;
              anything urgent, call. During filing season I block time daily
              purely for client questions.
            </p>
            <p>
              <strong className="font-semibold text-ink-950">Tools:</strong>{" "}
              Cloud accounting, digital document exchange, and e-signatures —
              most engagements never require an office visit.
            </p>
            <p>
              <strong className="font-semibold text-ink-950">
                Confidentiality:
              </strong>{" "}
              Your documents and data are handled under the ICAI code of
              conduct — stored securely, shared with no one.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Work with a CA who knows your name."
        message="Hi Vishal, I read your About page and would like to talk."
        cta="about-final"
      />
    </>
  );
}