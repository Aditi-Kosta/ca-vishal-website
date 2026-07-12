import type { LucideIcon } from "lucide-react";
import { Calculator, Building2, ShieldCheck, TrendingUp, BookOpen } from "lucide-react";

export type Service = {
  slug: string;
  name: string;
  icon: LucideIcon;
  /** One-sentence promise used on cards */
  promise: string;
  /** 3 bullets for the home-page card */
  cardBullets: string[];
  /** business | personal | both — drives the services-hub grouping */
  audience: "business" | "personal" | "both";
  hero: {
    h1: string;
    intro: string;
    prefill: string;
  };
  whoFor: string[];
  included: string[];
  process: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  cta: { title: string; subtitle: string };
};

export const services: Service[] = [
  {
    slug: "tax-gst",
    name: "Tax & GST Compliance",
    icon: Calculator,
    promise:
      "Returns filed on time, every time — GST, TDS, and income tax without the last-minute panic.",
    cardBullets: [
      "GST registration & monthly returns",
      "Income tax returns for businesses & individuals",
      "TDS compliance & notice replies",
    ],
    audience: "both",
    hero: {
      h1: "Taxes filed right, filed on time.",
      intro:
        "GST, TDS, and income tax for businesses — and ITRs, notices, and capital gains for individuals. One CA who tracks every deadline so you never have to.",
      prefill: "Hi Vishal, I need help with tax or GST filing.",
    },
    whoFor: [
      "You run a GST-registered business and returns keep sneaking up on you",
      "You're a salaried professional whose ITR got complicated — ESOPs, capital gains, two employers",
      "You received a tax notice and don't know how serious it is",
      "Your current filing setup is reactive — you only hear from your CA when something is due tomorrow",
      "You sold property or shares this year and want the tax handled correctly",
      "You want one person handling GST, TDS, and income tax together, not three vendors",
    ],
    included: [
      "GSTR-1 & GSTR-3B filed monthly, annual return (GSTR-9)",
      "GST registration, amendments & cancellation",
      "Income tax returns — individuals, firms & companies",
      "Advance tax computation & reminders",
      "TDS returns (24Q/26Q) & Form 16/16A issuance",
      "Reply drafting for income tax & GST notices",
      "Capital gains computation — property, shares, mutual funds",
      "Proactive due-date reminders before every deadline",
    ],
    process: [
      {
        title: "Share your documents",
        body: "A simple checklist tells you exactly what's needed. Send everything over WhatsApp or email — no office visit required.",
      },
      {
        title: "I prepare and review with you",
        body: "Every computation is explained in plain language before anything is filed. You'll understand what you're signing.",
      },
      {
        title: "Filed, confirmed, archived",
        body: "You get the acknowledgement the same day, and your documents stay organized for next year.",
      },
      {
        title: "Reminded before the next one",
        body: "Advance tax, GST, TDS — I track your calendar and nudge you before every due date.",
      },
    ],
    faqs: [
      {
        q: "What documents do I need for ITR filing?",
        a: "For salaried individuals: Form 16, bank statements, and investment proofs. For capital gains: broker statements or property sale deeds. For businesses: books of accounts and GST data. I'll send you a one-page checklist tailored to your situation before we start.",
      },
      {
        q: "How long does filing take?",
        a: "A straightforward salaried ITR is usually filed within 2–3 working days of receiving complete documents. Business returns and cases with capital gains take about a week. During peak season, sending documents early guarantees on-time filing.",
      },
      {
        q: "I received a notice. How worried should I be?",
        a: "Most notices are routine — mismatched TDS, a missed disclosure, or a simple verification. Send me a photo of the notice on WhatsApp and I'll tell you what it actually means and what the reply needs to say.",
      },
      {
        q: "Can you take over from my current CA mid-year?",
        a: "Yes. The handover is simpler than most people expect — past returns and registrations are all accessible online. I'll tell you the exact list of what I need, and I handle the transition end to end.",
      },
      {
        q: "What happens if a deadline is missed?",
        a: "Late fees and interest apply automatically under GST and income tax law, which is exactly why my process is built around reminders that reach you well before the due date — not on it.",
      },
      {
        q: "Do you work with clients outside your city?",
        a: "Yes — filings are fully digital. Most of my clients share documents over WhatsApp or email and we speak on a call whenever something needs discussion.",
      },
    ],
    cta: {
      title: "July 31 comes fast. Let's get ahead of it.",
      subtitle: "Send a message today — filing early is the cheapest tax advice there is.",
    },
  },
  {
    slug: "business-setup",
    name: "Startup & Business Setup",
    icon: Building2,
    promise:
      "From name approval to first invoice: incorporation, registrations, and compliant foundations.",
    cardBullets: [
      "Private limited, LLP & partnership formation",
      "GST, MSME & startup registrations",
      "First-year compliance calendar & bookkeeping setup",
    ],
    audience: "business",
    hero: {
      h1: "Start your company on solid ground.",
      intro:
        "Incorporation is the easy part — starting compliant is what saves you money and stress later. I set up your entity, registrations, and first-year systems so you can focus on the business itself.",
      prefill: "Hi Vishal, I'm starting a business and need help with setup and registration.",
    },
    whoFor: [
      "You're starting up and can't tell whether you need a private limited, LLP, or just a GST number",
      "You've been freelancing and it's time to formalize into an entity",
      "You registered a company online last year and haven't filed a single compliance since",
      "You're raising money and investors are asking for clean books and secretarial records",
      "You want the registrations done right the first time — not patched later",
    ],
    included: [
      "Entity structure advice — Pvt Ltd vs LLP vs partnership vs proprietorship",
      "Company / LLP incorporation with MCA, DIN & DSC",
      "GST, PAN, TAN, MSME (Udyam) & professional tax registrations",
      "Startup India / DPIIT recognition where eligible",
      "Founders' shareholding & basic agreement guidance",
      "Opening-balance bookkeeping & accounting system setup",
      "First-year compliance calendar — every filing, mapped and dated",
      "ROC annual filings (AOC-4, MGT-7) once you're running",
    ],
    process: [
      {
        title: "Structure conversation",
        body: "Thirty minutes on what you're building, revenue expectations, and funding plans — the structure follows from that, not the other way around.",
      },
      {
        title: "Names, documents, signatures",
        body: "I run name approval and prepare every form. You sign digitally. Incorporation typically completes in 10–15 working days.",
      },
      {
        title: "Registrations & systems",
        body: "GST, bank account support, accounting setup, and your compliance calendar — everything a running business needs from day one.",
      },
    ],
    faqs: [
      {
        q: "Private limited or LLP — which one do I need?",
        a: "If you plan to raise equity funding or issue ESOPs, private limited. If it's a services business run by partners with no outside investors, an LLP is lighter and cheaper to maintain. Many first businesses honestly just need a GST registration. I'll tell you which one fits — including when the answer is the cheaper one.",
      },
      {
        q: "How long does incorporation take?",
        a: "Typically 10–15 working days end to end, most of which is government processing. Name approval is the only step that occasionally needs a second attempt.",
      },
      {
        q: "What does a company cost to maintain per year?",
        a: "Beyond taxes, a private limited has mandatory annual ROC filings and audit; an LLP has fewer. The honest answer depends on your transactions — which is exactly what the first call establishes before you commit to a structure.",
      },
      {
        q: "I already incorporated online. Can you take over the compliance?",
        a: "Yes, this is common. I'll review what's been filed, catch up anything overdue, and put you on a proper calendar going forward.",
      },
      {
        q: "Do you help with Startup India recognition?",
        a: "Yes — DPIIT recognition unlocks tax benefits and easier compliance for eligible startups, and I handle the application as part of setup.",
      },
    ],
    cta: {
      title: "Build it right from day one.",
      subtitle: "A thirty-minute conversation now prevents a year of compliance clean-up later.",
    },
  },
  {
    slug: "audit-assurance",
    name: "Audit & Assurance",
    icon: ShieldCheck,
    promise:
      "Statutory and internal audits that strengthen your business, not just satisfy the law.",
    cardBullets: [
      "Statutory audit under Companies Act",
      "Tax audit under Section 44AB",
      "Internal audit & process review",
    ],
    audience: "business",
    hero: {
      h1: "Audits that make your business stronger.",
      intro:
        "An audit done properly is more than a signature — it's an annual health check on your controls, cash flows, and books. I audit personally, and you get findings you can actually act on.",
      prefill: "Hi Vishal, I need to discuss an audit requirement for my business.",
    },
    whoFor: [
      "Your company crossed the turnover threshold and statutory or tax audit now applies",
      "Your bank or investors are asking for audited financials",
      "You suspect leakages or process gaps and want an independent look at your books",
      "Your previous audits were a formality — signed, stamped, never discussed",
      "You need certifications — net worth, turnover, or fund utilization",
    ],
    included: [
      "Statutory audit under the Companies Act",
      "Tax audit under Section 44AB with Form 3CD",
      "GST audit support & annual reconciliations",
      "Internal audit & standard-operating-process review",
      "Stock and fixed-asset verification",
      "CA certifications — net worth, turnover, fund utilization",
      "A written findings note in plain language, discussed with you",
      "Audit-readiness support if your books need clean-up first",
    ],
    process: [
      {
        title: "Scoping & timeline",
        body: "We agree what's being audited, what I'll need, and the completion date — set against your bank, board, or filing deadlines.",
      },
      {
        title: "Fieldwork",
        body: "Books, vouchers, reconciliations, and controls — examined personally, with queries batched so your team isn't interrupted daily.",
      },
      {
        title: "Findings you can use",
        body: "Before the report is signed, we sit down over what the audit actually found — risks, leakages, and fixes, in plain language.",
      },
    ],
    faqs: [
      {
        q: "Does my business need an audit?",
        a: "It depends on your entity type and turnover — companies need statutory audit regardless of size, while proprietorships and firms are driven by the Section 44AB thresholds. Tell me your structure and rough turnover on WhatsApp and I'll give you a definitive answer in one message.",
      },
      {
        q: "How disruptive is the audit to my team?",
        a: "Minimal, if planned. I share the requirements list upfront, batch queries weekly, and do most verification from documents rather than sitting in your office for weeks.",
      },
      {
        q: "Our books are a mess. Can we still be audited?",
        a: "Yes — but clean-up comes first, and it's better done by the auditor's checklist than discovered mid-audit. I offer audit-readiness work exactly for this.",
      },
      {
        q: "How long does an audit take?",
        a: "A small company's statutory audit typically runs 2–4 weeks from receiving complete records. Timelines are agreed upfront in scoping and tracked against your filing deadlines.",
      },
      {
        q: "Can you audit a company whose accounting you don't handle?",
        a: "Yes — in fact for statutory audit, independence rules often require it. Many clients keep their bookkeeper and bring me in purely as auditor.",
      },
    ],
    cta: {
      title: "Get an audit you'll actually learn from.",
      subtitle: "Deadlines are met, and the findings meeting is where the real value shows up.",
    },
  },
  {
    slug: "advisory",
    name: "Advisory & Tax Planning",
    icon: TrendingUp,
    promise:
      "Proactive planning for businesses and families — pay what's fair, keep what's yours.",
    cardBullets: [
      "Year-round personal tax planning",
      "Business structure & transaction advice",
      "Virtual CFO for growing companies",
    ],
    audience: "both",
    hero: {
      h1: "Keep more of what you earn — legally, calmly, every year.",
      intro:
        "Good tax outcomes are designed in April, not discovered in July. Planning for salaried professionals and families, plus structure and CFO-level advice for growing businesses.",
      prefill: "Hi Vishal, I'd like to discuss tax planning / financial advisory.",
    },
    whoFor: [
      "Your income grew and your tax planning didn't — you're still just submitting proofs in January",
      "You can't tell whether the old or new tax regime is better for you",
      "You're selling property or a large investment and want the tax planned before the sale, not after",
      "Your business is growing and decisions — pricing, salaries, expansion — need a finance brain you don't have in-house",
      "You want a yearly financial review with someone who sees the whole picture: salary, business, investments, family",
    ],
    included: [
      "Annual tax planning — old vs new regime, salary structuring, investments",
      "Capital gains planning for property & equity sales",
      "Business structure & related-party transaction advice",
      "Virtual CFO — monthly MIS, cash-flow tracking, budget reviews",
      "HUF formation and family tax structuring where genuinely useful",
      "Retirement & major-purchase tax mapping",
      "One scheduled review call every quarter (advisory retainers)",
      "Written recommendations — every advice note documented",
    ],
    process: [
      {
        title: "The full-picture conversation",
        body: "Income, family, investments, plans for the next three years. Planning only works when it sees everything.",
      },
      {
        title: "A written plan",
        body: "Specific, dated actions — what to restructure, invest, or time differently — with the tax effect of each quantified.",
      },
      {
        title: "Check-ins that keep it live",
        body: "Rules change and life changes. Scheduled reviews keep the plan current instead of letting it expire in a drawer.",
      },
    ],
    faqs: [
      {
        q: "Is tax planning even worth it for a salaried person?",
        a: "Usually, yes — regime choice, salary restructuring, and timing of investments routinely change outcomes by tens of thousands of rupees a year. The first conversation will tell you honestly whether your situation has room to optimize or is already efficient.",
      },
      {
        q: "What does a Virtual CFO actually do?",
        a: "Monthly numbers you can read (MIS), cash-flow visibility, budget vs actual reviews, and a finance perspective in your business decisions — without hiring a full-time CFO. It suits businesses roughly between ₹1–25 crore turnover.",
      },
      {
        q: "When should I talk to you about selling property?",
        a: "Before you sign anything. Reinvestment exemptions under Sections 54/54F are deadline-driven, and the biggest savings come from structuring the transaction — which is impossible after the deed is registered.",
      },
      {
        q: "How is this different from what a mutual fund advisor does?",
        a: "I don't sell products, so there's nothing for me to push. The advice is about structure and tax — where product recommendations are needed, you take them to whichever advisor or platform you prefer.",
      },
      {
        q: "Old regime or new regime?",
        a: "It genuinely depends on your deductions profile — home loan, HRA, 80C usage, and NPS change the answer. It takes me one look at your numbers to tell you, and re-checking every April is part of planning.",
      },
    ],
    cta: {
      title: "Plan this year's taxes while they can still be planned.",
      subtitle: "The best time was April. The second-best time is this week.",
    },
  },
  {
    slug: "bookkeeping",
    name: "Accounting & Bookkeeping",
    icon: BookOpen,
    promise:
      "Clean books, month after month — so your numbers are always ready when you need them.",
    cardBullets: [
      "Monthly bookkeeping & bank reconciliation",
      "P&L, balance sheet & MIS reports",
      "Payroll processing & salary slips",
    ],
    audience: "business",
    hero: {
      h1: "Books that are always up to date.",
      intro:
        "Messy books create bad decisions, missed deductions, and audit stress. I handle your day-to-day accounting so your numbers are clean, current, and useful — not just a year-end scramble.",
      prefill: "Hi Vishal, I need help with accounting and bookkeeping for my business.",
    },
    whoFor: [
      "You\'re running a business but your books are months behind and nobody really knows the numbers",
      "You do your own accounting in a spreadsheet and it\'s getting out of hand",
      "Your accountant hands you a P&L once a year and you have no idea what happened in between",
      "You\'re growing and need proper monthly MIS reports before making hiring or expansion decisions",
      "You want payroll handled correctly — slips, PF, ESI, and professional tax sorted every month",
      "Your books need clean-up before an audit, fundraise, or loan application",
    ],
    included: [
      "Monthly bookkeeping in Tally / cloud accounting software",
      "Bank, cash & credit card reconciliation",
      "Accounts payable & receivable tracking",
      "Monthly P&L, balance sheet & cash-flow statement",
      "MIS report — actual vs budget, key ratios",
      "Payroll processing with salary slips & statutory deductions (PF, ESI, PT)",
      "TDS deduction & deposit tracking",
      "Year-end books finalization ready for audit or ITR",
    ],
    process: [
      {
        title: "Understand your business",
        body: "A quick call to understand your transactions, software preferences, and what reports you actually need. Setup takes one week.",
      },
      {
        title: "Monthly close, every month",
        body: "You share bank statements and bills — I reconcile, categorize, and close the books by the 10th of each month without chasing you.",
      },
      {
        title: "Reports you can read",
        body: "A concise MIS each month: revenue, expenses, cash position, and anything that needs your attention — in plain language, not accounting jargon.",
      },
      {
        title: "Always audit-ready",
        body: "Because the books are current and reconciled monthly, there is no year-end scramble. Auditors, investors, and banks get what they need the same week they ask.",
      },
    ],
    faqs: [
      {
        q: "Do I need to switch accounting software?",
        a: "Not necessarily. I work with Tally, Zoho Books, QuickBooks, and plain bank-statement reconciliation. If you have no system yet, I\'ll recommend what suits your transaction volume and budget.",
      },
      {
        q: "How do I share documents with you each month?",
        a: "WhatsApp or email — bank statements, bills, and any purchase invoices. Most clients share a folder link once and just drop files in. No office visits needed.",
      },
      {
        q: "Can you clean up books that are already a mess?",
        a: "Yes — catch-up bookkeeping is a regular engagement. I\'ll tell you upfront how far back the clean-up goes and what it will take, before we start.",
      },
      {
        q: "Is payroll included?",
        a: "It can be. Payroll processing — salary computation, slips, PF/ESI/PT deposits and returns — can be added to any bookkeeping engagement based on your headcount.",
      },
      {
        q: "How is this different from hiring an in-house accountant?",
        a: "No fixed salary, no leave, no replacement when they quit. You get consistent work at a fraction of the cost, plus a CA reviewing everything — which a junior in-house accountant cannot offer.",
      },
      {
        q: "Will you also handle my GST returns?",
        a: "Bookkeeping and GST compliance work naturally together — the same data feeds both. Most clients take both services together, and the pricing reflects that.",
      },
    ],
    cta: {
      title: "Stop flying blind on your own numbers.",
      subtitle: "Clean books take one setup call. The chaos of not having them costs far more.",
    },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}