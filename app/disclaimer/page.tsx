import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Website disclaimer as required under ICAI guidelines.",
};

// TODO: have this reviewed against the current ICAI Council Guidelines before launch.
export default function DisclaimerPage() {
  return (
    <section className="pb-24 pt-36 sm:pt-44">
      <div className="container-site max-w-[65ch]">
        <h1 className="font-display text-4xl font-medium tracking-tight text-ink-950">
          Disclaimer
        </h1>
        <div className="mt-8 space-y-5 leading-relaxed">
          <p>
            This website is intended solely to provide general information
            about {siteConfig.name}, Chartered Accountant, and the professional
            services offered. It is not intended to advertise or solicit work,
            in compliance with the guidelines issued by the Institute of
            Chartered Accountants of India (ICAI).
          </p>
          <p>
            The information on this website is provided for general awareness
            and does not constitute professional advice. Tax and regulatory
            positions depend on individual facts and current law; you should
            obtain specific professional advice before acting on anything read
            here.
          </p>
          <p>
            By accessing this website, you acknowledge that you are seeking
            information about the practice voluntarily and that no material on
            this site creates a client relationship or constitutes an
            invitation or inducement of any kind.
          </p>
          <p>
            {siteConfig.name} accepts no liability for any loss arising from
            reliance on the contents of this website.
          </p>
        </div>
      </div>
    </section>
  );
}
