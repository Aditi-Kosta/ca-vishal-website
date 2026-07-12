/**
 * HRA Exemption Calculator — Section 10(13A) read with Rule 2A
 * of the Income Tax Act, 1961.
 *
 * Exemption = minimum of:
 *   (a) Actual HRA received from employer
 *   (b) Rent paid − 10% of (Basic + DA forming part of retirement benefit)
 *   (c) 50% of Basic+DA if metro city, 40% if non-metro
 *
 * Metro cities (50% limit): Delhi, Mumbai, Kolkata, Chennai.
 * Applicable only under the Old Tax Regime — New Regime offers no HRA exemption.
 *
 * All amounts are monthly inputs; results are shown both monthly and annually.
 */

export const METRO_CITIES = ["Delhi", "Mumbai", "Kolkata", "Chennai"] as const;
export type MetroCity = (typeof METRO_CITIES)[number];

export type HraInputs = {
  basicSalary: number;      // monthly
  dearnessAllowance: number; // monthly DA forming part of retirement benefit
  hraReceived: number;      // monthly HRA component from employer
  rentPaid: number;         // monthly rent actually paid
  city: string;             // to determine 50% vs 40% limit
};

export type HraResult = {
  // The three components of Rule 2A — monthly
  componentA: number; // Actual HRA received
  componentB: number; // Rent paid − 10% of Basic+DA (floored at 0)
  componentC: number; // 50% or 40% of Basic+DA
  // Final
  exemptMonthly: number;
  exemptAnnual: number;
  taxableMonthly: number;
  taxableAnnual: number;
  isMetro: boolean;
  cityRate: number; // 0.5 or 0.4
};

export function calculateHra(inputs: HraInputs): HraResult {
  const { basicSalary, dearnessAllowance, hraReceived, rentPaid, city } = inputs;

  const basicPlusDa = basicSalary + dearnessAllowance;
  const isMetro = METRO_CITIES.includes(city as MetroCity);
  const cityRate = isMetro ? 0.5 : 0.4;

  const componentA = hraReceived;
  const componentB = Math.max(0, rentPaid - 0.1 * basicPlusDa);
  const componentC = cityRate * basicPlusDa;

  const exemptMonthly = Math.min(componentA, componentB, componentC);
  const taxableMonthly = Math.max(0, hraReceived - exemptMonthly);

  return {
    componentA,
    componentB,
    componentC,
    exemptMonthly,
    exemptAnnual: exemptMonthly * 12,
    taxableMonthly,
    taxableAnnual: taxableMonthly * 12,
    isMetro,
    cityRate,
  };
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}