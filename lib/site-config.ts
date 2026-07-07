/**
 * Single source of truth for identity + contact data (DESIGN_SPEC.md §7.1).
 * TODO: every value marked [PLACEHOLDER] must be confirmed with CA Vishal
 * before launch — never ship invented facts.
 */
export const siteConfig = {
  name: "CA Vishal",
  legalName: "Vishal & Co., Chartered Accountant", // [PLACEHOLDER]
  tagline: "Chartered Accountant",
  url: "https://www.cavishal.in", // [PLACEHOLDER] — final domain
  phone: "+910000000000", // [PLACEHOLDER]
  phoneDisplay: "+91 00000 00000", // [PLACEHOLDER]
  whatsapp: "910000000000", // [PLACEHOLDER] — digits only, country code first
  email: "hello@cavishal.in", // [PLACEHOLDER]
  address: "Office address, City, State — PIN", // [PLACEHOLDER]
  hours: "Mon–Sat, 10:30 AM – 7:00 PM",
  icaiMembership: "000000", // [PLACEHOLDER]
  icaiMemberSince: 2014, // [PLACEHOLDER]
  stats: {
    // [PLACEHOLDER] — confirm real figures; the spec forbids invented numbers
    yearsInPractice: 12,
    returnsPerYear: 800,
    businessesServed: 150,
    serviceLines: 4,
  },
} as const;

export function waLink(message: string) {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}
