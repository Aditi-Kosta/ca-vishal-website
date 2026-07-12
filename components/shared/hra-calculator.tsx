"use client";

import { useState, useMemo } from "react";
import { Info } from "lucide-react";
import { calculateHra, formatINR, METRO_CITIES } from "@/lib/hra";
import { buttonClasses } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { cn } from "@/lib/utils";

const CITIES = [
  // Metro — 50% limit
  ...METRO_CITIES,
  // Non-metro — 40% limit
  "Bengaluru",
  "Hyderabad",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
  "Surat",
  "Other city",
].sort((a, b) => {
  // Keep metros at top
  const aMetro = METRO_CITIES.includes(a as any);
  const bMetro = METRO_CITIES.includes(b as any);
  if (aMetro && !bMetro) return -1;
  if (!aMetro && bMetro) return 1;
  return a.localeCompare(b);
});

type Field = {
  id: keyof Omit<Inputs, "city">;
  label: string;
  hint: string;
};

type Inputs = {
  basicSalary: string;
  dearnessAllowance: string;
  hraReceived: string;
  rentPaid: string;
  city: string;
};

const FIELDS: Field[] = [
  {
    id: "basicSalary",
    label: "Basic salary",
    hint: "Monthly basic as per your payslip",
  },
  {
    id: "dearnessAllowance",
    label: "Dearness allowance (DA)",
    hint: "DA forming part of retirement benefit — 0 for most private employees",
  },
  {
    id: "hraReceived",
    label: "HRA received from employer",
    hint: "Monthly HRA component in your CTC",
  },
  {
    id: "rentPaid",
    label: "Rent paid",
    hint: "Actual monthly rent you pay",
  },
];

const inputClasses =
  "h-11 w-full rounded-lg border border-line bg-white px-3.5 text-base text-ink-950 placeholder:text-mute focus:border-accent-600 focus:outline-none focus:ring-2 focus:ring-accent-600/20";

export function HraCalculator() {
  const [inputs, setInputs] = useState<Inputs>({
    basicSalary: "",
    dearnessAllowance: "",
    hraReceived: "",
    rentPaid: "",
    city: "Mumbai",
  });

  const [touched, setTouched] = useState(false);

  const parsed = useMemo(() => ({
    basicSalary: parseFloat(inputs.basicSalary) || 0,
    dearnessAllowance: parseFloat(inputs.dearnessAllowance) || 0,
    hraReceived: parseFloat(inputs.hraReceived) || 0,
    rentPaid: parseFloat(inputs.rentPaid) || 0,
    city: inputs.city,
  }), [inputs]);

  const result = useMemo(() => {
    if (!touched) return null;
    if (!parsed.basicSalary || !parsed.hraReceived || !parsed.rentPaid) return null;
    return calculateHra(parsed);
  }, [parsed, touched]);

  function handleChange(id: keyof Inputs, value: string) {
    setInputs((prev) => ({ ...prev, [id]: value }));
  }

  function handleCalculate() {
    setTouched(true);
  }

  function handleReset() {
    setInputs({
      basicSalary: "",
      dearnessAllowance: "",
      hraReceived: "",
      rentPaid: "",
      city: "Mumbai",
    });
    setTouched(false);
  }

  const waMessage = result
    ? `Hi Vishal, I used your HRA calculator. My exempt HRA is ${formatINR(result.exemptAnnual)} annually. I'd like to understand how to optimise my tax further.`
    : "Hi Vishal, I'd like to discuss HRA and tax planning.";

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-10">
      {/* Input panel */}
      <div className="rounded-2xl border border-line bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-display text-xl font-medium text-ink-950">
          Your details
        </h2>
        <p className="mt-1 text-sm text-mute">All amounts are monthly (₹)</p>

        <div className="mt-6 grid gap-5">
          {FIELDS.map((field) => (
            <div key={field.id}>
              <label
                htmlFor={field.id}
                className="mb-1.5 block text-sm font-medium text-ink-950"
              >
                {field.label}
              </label>
              <input
                id={field.id}
                type="number"
                min="0"
                inputMode="numeric"
                placeholder="0"
                value={inputs[field.id]}
                onChange={(e) => handleChange(field.id, e.target.value)}
                className={inputClasses}
              />
              <p className="mt-1 text-xs text-mute">{field.hint}</p>
            </div>
          ))}

          {/* City */}
          <div>
            <label
              htmlFor="city"
              className="mb-1.5 block text-sm font-medium text-ink-950"
            >
              City of residence
            </label>
            <select
              id="city"
              value={inputs.city}
              onChange={(e) => handleChange("city", e.target.value)}
              className={inputClasses}
            >
              <optgroup label="Metro cities (50% limit)">
                {METRO_CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </optgroup>
              <optgroup label="Non-metro cities (40% limit)">
                {CITIES.filter((c) => !METRO_CITIES.includes(c as any)).map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </optgroup>
            </select>
            <p className="mt-1 text-xs text-mute">
              Metro cities (Delhi, Mumbai, Kolkata, Chennai) get a 50% exemption limit; all others 40%
            </p>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button
            onClick={handleCalculate}
            className={buttonClasses("primary", "lg", "flex-1")}
          >
            Calculate
          </button>
          {touched && (
            <button
              onClick={handleReset}
              className={buttonClasses("secondary", "lg")}
            >
              Reset
            </button>
          )}
        </div>

        {/* Old regime notice */}
        <div className="mt-4 flex items-start gap-2 rounded-lg bg-accent-50 p-3">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-700" />
          <p className="text-xs leading-relaxed text-accent-700">
            HRA exemption applies only under the <strong>Old Tax Regime</strong>.
            Under the New Regime, the full HRA received is taxable.
          </p>
        </div>
      </div>

      {/* Result panel */}
      <div className="flex flex-col gap-6">
        {!result ? (
          <div className="flex flex-1 items-center justify-center rounded-2xl border border-dashed border-line p-10 text-center">
            <div>
              <p className="font-medium text-ink-950">Results appear here</p>
              <p className="mt-1 text-sm text-mute">
                Fill in your details and hit Calculate
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Summary cards */}
            <div className="grid grid-cols-2 gap-4">
              <ResultCard
                label="HRA exempt (annual)"
                value={formatINR(result.exemptAnnual)}
                sub={`${formatINR(result.exemptMonthly)} / month`}
                highlight
              />
              <ResultCard
                label="HRA taxable (annual)"
                value={formatINR(result.taxableAnnual)}
                sub={`${formatINR(result.taxableMonthly)} / month`}
              />
            </div>

            {/* Breakdown */}
            <div className="rounded-2xl border border-line bg-white p-6 shadow-xs">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-mute">
                How it's calculated (Rule 2A)
              </h3>
              <p className="mt-1 text-xs text-mute">
                Exemption = lowest of the three amounts below
              </p>
              <div className="mt-4 space-y-3">
                <BreakdownRow
                  label="(a) HRA received"
                  value={formatINR(result.componentA)}
                  isMin={result.exemptMonthly === result.componentA}
                />
                <BreakdownRow
                  label="(b) Rent paid − 10% of Basic+DA"
                  value={formatINR(result.componentB)}
                  isMin={result.exemptMonthly === result.componentB}
                />
                <BreakdownRow
                  label={`(c) ${result.isMetro ? "50%" : "40%"} of Basic+DA (${result.isMetro ? "metro" : "non-metro"})`}
                  value={formatINR(result.componentC)}
                  isMin={result.exemptMonthly === result.componentC}
                />
              </div>
              <div className="mt-4 border-t border-line pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-ink-950">
                    Exempt per month
                  </span>
                  <span className="font-semibold text-accent-700">
                    {formatINR(result.exemptMonthly)}
                  </span>
                </div>
              </div>
            </div>

            {/* Disclaimer + CTA */}
            <div className="rounded-2xl border border-line bg-cream-100/60 p-6">
              <p className="text-xs leading-relaxed text-mute">
                This is an estimate based on Section 10(13A) and Rule 2A of the
                Income Tax Act, 1961. Actual exemption may vary based on your
                full salary structure, employer declarations, and applicable
                assessment year. Consult a CA before filing.
              </p>
              <WhatsAppButton
                message={waMessage}
                cta="hra-calculator-result"
                size="md"
                className="mt-4"
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ResultCard({
  label,
  value,
  sub,
  highlight,
}: {
  label: string;
  value: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border p-5 shadow-xs",
        highlight
          ? "border-accent-600/20 bg-accent-50"
          : "border-line bg-white"
      )}
    >
      <p className={cn("text-xs font-medium", highlight ? "text-accent-700" : "text-mute")}>
        {label}
      </p>
      <p className={cn("mt-2 font-display text-2xl font-medium", highlight ? "text-accent-700" : "text-ink-950")}>
        {value}
      </p>
      <p className={cn("mt-0.5 text-xs", highlight ? "text-accent-600" : "text-mute")}>
        {sub}
      </p>
    </div>
  );
}

function BreakdownRow({
  label,
  value,
  isMin,
}: {
  label: string;
  value: string;
  isMin: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm",
        isMin ? "bg-accent-50 font-medium text-accent-700" : "text-ink-900"
      )}
    >
      <span className="mr-4">{label}</span>
      <span className="shrink-0 tabular-nums">
        {value}
        {isMin && (
          <span className="ml-2 rounded-full bg-accent-600 px-1.5 py-0.5 text-[10px] font-semibold text-white">
            lowest
          </span>
        )}
      </span>
    </div>
  );
}