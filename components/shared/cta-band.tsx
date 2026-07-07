import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";

type Props = {
  title: string;
  subtitle?: string;
  message: string;
  cta: string;
};

export function CtaBand({ title, subtitle, message, cta }: Props) {
  return (
    <section className="bg-ink-950 py-20 text-center text-white sm:py-24">
      <div className="container-site" data-reveal>
        <h2 className="mx-auto max-w-xl font-display text-3xl font-medium tracking-tight sm:text-4xl text-balance">
          {title}
        </h2>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-lg text-lg text-slate-400">
            {subtitle}
          </p>
        )}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            message={message}
            cta={cta}
            size="lg"
            variant="onDarkSolid"
          />
          <a
            href={`tel:${siteConfig.phone}`}
            data-cta={`${cta}-call`}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-6 text-base font-medium text-white transition-colors hover:bg-white/10"
          >
            <Phone className="size-4.5" />
            Call {siteConfig.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
