import type { Metadata } from "next";
import { HraCalculator } from "@/components/shared/hra-calculator";
import { CtaBand } from "@/components/shared/cta-band";

export const metadata: Metadata = {
  title: "HRA Exemption Calculator — Section 10(13A) | CA Vishal",
  description:
    "Calculate your HRA tax exemption instantly. Based on Section 10(13A) and Rule 2A of the Income Tax Act, 1961. Free tool by CA Vishal.",
  openGraph: {
    title: "HRA Exemption Calculator — Free Tool by CA Vishal",
    description:
      "Find out exactly how much of your HRA is tax-exempt. Based on Section 10(13A) and Rule 2A of the Income Tax Act, 1961.",
    type: "website",
  },
};
export default function HraCalculatorPage() {
  return (
    <>
      <section className="pb-14 pt-36 sm:pt-44">
        <div className="container-site">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-700">
            Free Tool
          </p>
          <h1 className="mt-4 max-w-[28ch] font-display text-4xl font-medium tracking-tight text-ink-950 sm:text-5xl text-balance">
            HRA Exemption Calculator
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">
            Find out exactly how much of your HRA is tax-exempt — based on
            Section 10(13A) and Rule 2A of the Income Tax Act, 1961.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-site">
          <HraCalculator />
        </div>
      </section>

      <CtaBand
        title="Want to optimise beyond HRA?"
        message="Hi Vishal, I used your HRA calculator and would like to discuss tax planning."
        cta="hra-calculator-final"
      />
    </>
  );
}