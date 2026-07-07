# CA Vishal — Website Design Specification

**Version 1.0 · July 2026**
**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · shadcn/ui
**Positioning:** Solo personal brand — CA Vishal as the trusted individual expert
**Primary conversion:** WhatsApp / phone contact
**Audience:** Business owners & startup founders + salaried individuals (equal weight)

---

## 0. Strategic Foundations (read this first)

### 0.1 The core design thesis

Most CA websites in India look like they were built in 2009: cluttered service lists, stock photos of handshakes, marquee tickers of due dates. That is the opportunity. A CA site that looks and feels like **Stripe or Linear** instantly signals "this professional operates at a different level" — and for a solo personal brand, the website *is* the office lobby.

The thesis: **calm authority**. Not loud, not salesy. Generous whitespace, confident typography, one clear action on every screen. The visitor should feel the same way they'd feel walking into a quiet, well-organized office: *this person has it handled.*

### 0.2 Design constraint the brief missed — ICAI compliance ⚠️

The template brief asks for **testimonials** and **pricing cards**. For a practicing Chartered Accountant in India, both are a compliance risk. The ICAI Council Guidelines for members' websites restrict solicitation: client names/logos, testimonials, and fee schedules on a CA's website can violate the Code of Ethics (Clause 6 & 7 of Part I, First Schedule).

**Design response — compliant trust-building instead:**

| Instead of… | Use… |
|---|---|
| Client logos / names | Anonymized industry descriptors ("a Pune-based D2C brand", "a SaaS startup, 40 employees") |
| Testimonial carousels | Credentials wall: ICAI membership, years in practice, qualifications, process transparency |
| Pricing cards / fee content | Nothing — pricing and fee copy are omitted from the site entirely. Fees are discussed on the first WhatsApp chat or call, which doubles as the conversion moment |
| "Hire me!" push copy | Educational authority: insights, due-date tools, calculators (passive attraction is explicitly allowed) |

> **Action item:** Confirm with CA Vishal whether he wants to include Google Reviews (off-site reviews linked, not embedded, is the common compliant pattern). This spec designs the trust layer without testimonials; a `SocialProof` slot is reserved if he clears it.

### 0.3 The dual-audience problem (and the fix)

Businesses and salaried individuals want different things: a founder scans for *capability and reliability*; an individual scans for *speed, price-clarity, and ease*. Cramming both into one message dilutes both.

**Fix: a forked journey from the hero.** One shared brand story, then an explicit split — two large "audience doors" directly under the hero ("For your business" / "For you personally") that route each visitor into a tailored path. Every services page declares who it's for in the first line. Navigation stays unified; journeys diverge one scroll below the fold.

### 0.4 WhatsApp-first conversion (and its guardrails)

WhatsApp converts brilliantly for Indian professional services, but a naked green blob floating over a premium layout cheapens it. Rules:

1. **Every CTA opens WhatsApp with a pre-filled, context-aware message** (`https://wa.me/91XXXXXXXXXX?text=...`). A visitor on the GST page gets "Hi Vishal, I need help with GST filing" pre-filled. This kills the blank-message drop-off.
2. The floating WhatsApp button appears **only after the user scrolls past the hero** (the hero has its own CTA — don't compete with yourself), and is styled to match the design system (ink-colored pill that reveals WhatsApp green on hover), not the default green circle.
3. **Secondary CTA is always "Call now"** on mobile (`tel:` link) and an enquiry form on desktop, because desktop users often don't have WhatsApp Web open.
4. Track every CTA with a `data-cta` attribute from day one so conversion can be measured per section.

---

## 1. Information Architecture

### 1.1 Sitemap

```
/                           Home
/about                      About CA Vishal
/services                   Services hub (all four lines)
/services/tax-gst           Tax & GST Compliance
/services/business-setup    Startup & Business Setup
/services/audit-assurance   Audit & Assurance
/services/advisory          Advisory & Tax Planning
/insights                   Articles & updates (blog)
/insights/[slug]            Individual article
/tools                      Free tools (calculators, due-date calendar)
/contact                    Contact & enquiry
/privacy-policy             Legal
/disclaimer                 Legal (ICAI-required website disclaimer)
```

**Deliberately excluded** (challenge to the template):
- **/pricing** — ICAI risk (§0.2) and CA work is scope-based anyway. No pricing or fee content appears anywhere on the site; fees are discussed on the first call or chat.
- **/testimonials** — same reason.
- **/team** — solo personal brand; a team page with one person reads as a firm pretending to be bigger. About page carries this weight.
- A separate **/faq** — FAQs live contextually on each service page (higher intent, better SEO) plus a condensed block on Contact.

### 1.2 Purpose of each page

| Page | Job to be done | Primary CTA |
|---|---|---|
| **Home** | Convert warm referrals ("just Google him") and split the two audiences into the right journey | WhatsApp |
| **About** | Convert the skeptic — credentials, story, philosophy, face | WhatsApp |
| **Services hub** | Orient: "does he do what I need?" — scannable in 15 seconds | Route to detail page |
| **Service detail ×4** | Convert high-intent visitors; each is a standalone landing page (SEO + ads-ready) | WhatsApp (pre-filled per service) |
| **Insights** | Passive authority + SEO. Due-date season traffic is enormous | Newsletter / WhatsApp |
| **Tools** | Lead magnet — HRA calculator, income-tax estimator, due-date calendar. Individuals arrive for tools, leave as leads | WhatsApp after result |
| **Contact** | Catch-all for form-preferring visitors; office info, map, hours | Form + WhatsApp + call |
| **Disclaimer/Privacy** | ICAI website guidelines require a disclaimer; privacy for the form | — |

**Phasing note:** Ship Phase 1 = Home, About, Services hub + 4 detail pages, Contact, legal. Phase 2 = Insights + Tools. The IA and nav are designed so Phase 2 slots in without redesign (nav shows "Insights" and "Tools" from day one only if content exists — never ship empty sections).

---

## 2. UX Strategy

### 2.1 User journeys

**Journey A — Founder "Priya", referred by a friend (mobile, evening)**
1. Lands on Home from a WhatsApp-forwarded link → hero must confirm in 3 seconds: *real CA, serious, does startup work*.
2. Taps "For your business" door → scans services → opens **Business Setup** page.
3. Scans "What's included" and "How it works" (process steps kill anxiety).
4. Taps WhatsApp CTA → message pre-filled "Hi Vishal, I'm starting a company and need help with incorporation" → sends.
   *Total: under 90 seconds, 3 screens. Every screen she touches needs a WhatsApp exit.*

**Journey B — Salaried "Rahul", Googled "CA near me for ITR filing" (mobile, lunch break)**
1. Lands directly on **Tax & GST** service page (SEO entry — service pages must stand alone: own mini-hero, own trust strip, no assumption Home was seen).
2. Wants two answers fast: *can you file my ITR, and how quickly?* — "Who this is for" bullets and the "How it works" steps answer both above the second scroll.
3. Hesitates → scrolls FAQ ("What documents do I need?", "How long does it take?").
4. Taps "Call now" — individuals near deadlines prefer calls.

**Journey C — Skeptical SME owner "Suresh", comparing 3 CAs (desktop, office)**
1. Home → **About** (he's evaluating the *person*). Credentials block, years in practice, philosophy.
2. → **Audit & Assurance** page → reads process and scope detail (detail depth = competence signal for this persona).
3. Fills the **enquiry form** on Contact (desktop, formal-preference persona) → confirmation promises response within 1 business day.

### 2.2 CTA hierarchy

| Level | CTA | Copy | Where |
|---|---|---|---|
| Primary | WhatsApp deep-link, pre-filled per page | "Chat on WhatsApp" | Hero, every service page, floating button, footer |
| Secondary | `tel:` call link | "Call +91-XXXXX XXXXX" | Beside every primary CTA on mobile; navbar on mobile |
| Tertiary | Enquiry form | "Send an enquiry" | Contact page, end-of-page CTA bands |
| Micro | Newsletter (Phase 2) | "Get due-date reminders" | Insights, Tools, footer |

**Rule: exactly one primary CTA visible per viewport.** Never stack WhatsApp + Call + Form at equal visual weight — primary is filled, secondary is ghost/outline, tertiary is a text link.

### 2.3 Trust-building elements (ICAI-compliant)

1. **The face.** Professional portrait of CA Vishal in the hero and About. Solo brand = the person is the product. This is the single highest-leverage asset — budget a real photoshoot (see §6.5).
2. **Credentials strip** under the hero: *ICAI Membership No. · Years in practice · B.Com/CA qualifications · City*. Rendered as quiet, factual metadata — not badges screaming "TRUSTED!".
3. **Numbers band:** "12+ years in practice · 800+ returns filed every year · 150+ businesses served · 4 service lines." (Confirm real numbers with Vishal; never invent.)
4. **Process transparency:** every service page has a numbered "How it works" (3–4 steps). Predictability = trust for anxious first-time clients.
5. **Educational authority:** Insights + Tools (Phase 2). A CA who explains is a CA who knows.
6. **Responsiveness promise:** "Replies within a few working hours" near WhatsApp CTAs — sets expectations and signals professionalism.
7. **Footer completeness:** full office address, hours, membership number, disclaimer link. Incomplete footers read as fly-by-night.

### 2.4 Conversion optimization opportunities

- **Context-aware WhatsApp pre-fills** (§0.4) — the single biggest lever.
- **Sticky mobile action bar** on service pages: slim bottom bar with "Chat on WhatsApp" + call icon, appears after 50% scroll. Replaces the floating blob on mobile.
- **Deadline urgency (ethical):** during filing season, a slim top banner — "ITR filing for AY 2026-27 is open · Due July 31" → links to Tax page. Factual, not manufactured urgency.
- **Tools as lead-capture:** calculator result screens end with "Want this optimized? Chat with Vishal" pre-filled with the tool context.
- **Thank-you states that keep momentum:** after form submit, show WhatsApp CTA too ("Need a faster answer?").
- **Per-CTA analytics** via `data-cta` attributes → measure which sections convert; iterate quarterly.

---

## 3. Complete Page Designs

> Copy below is production-intent draft. Replace bracketed placeholders with real facts. Never ship invented numbers.

### 3.1 Home (`/`)

**Section order:** Announcement bar (seasonal, optional) → Navbar → Hero → Credentials strip → Audience split → Services overview → Why Vishal (numbers + differentiators) → How engagement works → Insights teaser (Phase 2) → Final CTA band → Footer.

---

**1. Hero** — `HeroHome`
- **Layout:** Two-column on desktop (55/45). Left: eyebrow, H1, subcopy, CTA pair, micro-trust line. Right: portrait of Vishal — clean cutout or softly-lit photo on a subtle tonal background panel, *not* a full-bleed stock image. Mobile: text first, portrait below at reduced height.
- **Eyebrow:** `CHARTERED ACCOUNTANT · [CITY]`
- **H1:** *"Your finances, handled by someone who actually picks up the phone."*
  - Alternative (safer): *"Clear, dependable accounting for your business and your family."*
  - Rationale: leads with the solo-brand differentiator — accessibility and personal attention — which big firms can't claim. Avoids the generic "Trusted CA services" that every competitor uses.
- **Subcopy:** *"I'm CA Vishal [Surname]. For [12]+ years I've helped founders, business owners, and working professionals stay compliant, save tax, and make confident financial decisions — with straight answers and no jargon."*
- **CTA primary:** `Chat on WhatsApp` (pre-fill: "Hi Vishal, I found your website and would like to discuss my requirements.")
- **CTA secondary (ghost):** `Explore services`
- **Micro-trust line** below CTAs: *"Replies within a few working hours · ICAI Member No. [XXXXX]"*
- **Visual notes:** background is the warm off-white base with a very subtle radial tint behind the portrait. No gradient meshes, no 3D blobs — restraint is the premium signal here.

**2. Credentials strip** — `CredentialsStrip`
- Full-width quiet band (muted background), single row, 4 items separated by dots or hairlines: *ICAI Member since [year] · [12]+ years in practice · [City]-based, serves all India · [800]+ returns filed yearly*.
- Small text, tabular feel. Desktop: one row; mobile: 2×2 grid.

**3. Audience split** — `AudienceSplit`
- **Section heading:** *"What brings you here?"*
- Two large clickable cards side-by-side (stack on mobile):
  - **Card A — For your business:** icon (storefront/graph), *"GST, incorporation, audit, and a CA who understands how founders think."* → links to `/services#business` — lists: GST & tax compliance · Company/LLP setup · Audit · Virtual CFO & advisory.
  - **Card B — For you personally:** icon (person/umbrella), *"ITR filing, tax planning, and notices — sorted without the stress."* → links to `/services#personal` — lists: Income tax returns · Tax planning · Notice replies · Investments & capital gains.
- Cards use the elevated card style with a visible hover lift + arrow slide. These are the two most important clicks on the page — size them generously (min 240px tall on desktop).

**4. Services overview** — `ServicesGrid`
- **Heading:** *"Four ways I can help"* · **Subcopy:** *"Focused service lines, not a hundred-item menu. Each one handled personally."*
- 4 feature cards in a 2×2 grid (desktop) / single column (mobile). Each card: line icon, service name, one-sentence promise, 3 bullet deliverables, "Learn more →".
  - **Tax & GST Compliance** — *"Returns filed on time, every time — GST, TDS, and income tax without the last-minute panic."*
  - **Startup & Business Setup** — *"From name approval to first invoice: incorporation, registrations, and compliant foundations."*
  - **Audit & Assurance** — *"Statutory and internal audits that strengthen your business, not just satisfy the law."*
  - **Advisory & Tax Planning** — *"Proactive planning for businesses and families — pay what's fair, keep what's yours."*

**5. Why Vishal** — `StatsBand` + `DifferentiatorList`
- **Heading:** *"Why clients stay for years"*
- Left column: 3 differentiators with short bold lead-ins:
  - *"One CA, start to finish."* You talk to me — not a junior who changes every quarter.
  - *"Deadlines are my job, not yours."* Proactive reminders before every due date.
  - *"Advice in plain language."* You'll understand every filing you sign.
- Right column (or band above): animated count-up stats (numbers from §2.3.3).

**6. How engagement works** — `ProcessSteps`
- **Heading:** *"Getting started is simple"*
- 3 steps, horizontal on desktop, numbered vertical line on mobile:
  1. **Say hello** — WhatsApp or call; tell me what you need in your own words.
  2. **Get a clear plan** — scope and timeline agreed upfront. No surprises.
  3. **Relax** — I handle the filings, keep you posted, and flag what's coming next.
- End with inline `Chat on WhatsApp` CTA.

**7. Final CTA band** — `CtaBand`
- Full-width ink-navy band, centered. **H2:** *"Let's take finances off your worry list."* Subcopy: *"A quick chat costs nothing — and usually saves a lot."* CTAs: WhatsApp (primary, filled white/green-on-hover) + "Call +91-XXXXX XXXXX" (ghost white).

---

### 3.2 About (`/about`)

**Section order:** Page hero → Story → Credentials & timeline → Philosophy/values → How I work → CTA band.

1. **Page hero** — `PageHero` variant with portrait. **H1:** *"The person behind the practice."* Subcopy: *"Chartered Accountant, [City]. [12] years, one promise: you'll always know where you stand."*
2. **Story** — `ProseSection`, 3 short paragraphs, first-person: why he became a CA, what he saw clients struggle with, why he practices solo ("every client gets the principal, not a process"). Pull-quote styling on one key sentence.
3. **Credentials & timeline** — `Timeline`: qualification year, practice founded, milestones (service lines added, [N] clients). Vertical line, year markers. Factual, quiet.
4. **Philosophy** — `ValueCards`, 3 cards: *Clarity over jargon · Proactive, not reactive · Long-term relationships over transactions.* One sentence each.
5. **How I work** — short prose: response times, tools used (e.g., cloud accounting, digital document handling), confidentiality commitment.
6. **CTA band** — *"Work with a CA who knows your name."* → WhatsApp.

---

### 3.3 Services hub (`/services`)

1. **Page hero** — **H1:** *"Services"* with subcopy: *"Everything below is handled personally — scoped clearly and delivered on time."*
2. **Anchor pills** — sticky sub-nav: `For businesses` / `For individuals` (anchors `#business`, `#personal`, used by the Home audience split).
3. **Business section** (`#business`) — heading *"For your business"*, then the 3 business-weighted service cards (Tax & GST, Business Setup, Audit) in rich horizontal cards: icon, description, 4–5 deliverable bullets, "See details →".
4. **Personal section** (`#personal`) — heading *"For you personally"*, Tax & GST (personal angle: ITR, notices) + Advisory (planning, investments) cards.
   *(Note: Tax & GST appears in both — its detail page serves both audiences with a segmented layout, §3.4.)*
5. **"Not sure which?"** — `MiniCta`: *"Describe your situation on WhatsApp — I'll tell you exactly what you need, and what you don't."* This line does double duty: routes the confused *and* signals honesty (telling people what they *don't* need).
6. **CTA band.**

---

### 3.4 Service detail pages (`/services/*`) — shared template `ServicePage`

Each is a standalone landing page. **Section order:** Mini-hero → Who this is for → What's included → How it works → FAQ → CTA band.

1. **Mini-hero:** eyebrow (`SERVICES / TAX & GST`), H1, one-para promise, WhatsApp CTA pre-filled for this service, trust micro-line.
2. **Who this is for** — `AudienceBullets`: 4–6 "you" statements (*"You run a GST-registered business and returns keep sneaking up on you"* / *"You received a notice and don't know how serious it is"*). Self-qualification converts better than feature lists.
3. **What's included** — `DeliverablesGrid`: 6–8 concrete items with check icons. Concrete beats abstract: "GSTR-1 & GSTR-3B filed monthly" not "GST compliance services."
4. **How it works** — `ProcessSteps` (service-specific 3–4 steps with realistic timeline hints: "Incorporation: typically 10–15 working days").
5. **FAQ** — `FaqAccordion`, 5–7 service-specific questions (documents needed, timelines, penalties, "can you take over from my current CA?"). These are also the SEO long-tail targets.
6. **CTA band** with service-specific headline (e.g. Tax page: *"July 31 comes fast. Let's get ahead of it."*).

**Per-page headlines:**
- **Tax & GST:** H1 *"Taxes filed right, filed on time."* — page uses a two-tab or two-column split: *For businesses* (GST, TDS, corporate ITR) / *For individuals* (ITR, notices, capital gains).
- **Business Setup:** H1 *"Start your company on solid ground."*
- **Audit & Assurance:** H1 *"Audits that make your business stronger."*
- **Advisory & Planning:** H1 *"Keep more of what you earn — legally, calmly, every year."*

---

### 3.5 Insights (`/insights`) — Phase 2

1. **Page hero:** H1 *"Insights"*, subcopy *"Plain-language updates on tax, compliance, and money — written for humans, not accountants."*
2. **Featured article** — large `BlogCardFeatured` (image/graphic, category chip, title, excerpt, date, read time).
3. **Article grid** — `BlogCard` ×N, 3-col desktop / 1-col mobile. Category filter pills (Tax, GST, Startups, Personal finance).
4. **Newsletter band** — *"One useful email before every due date. No spam, unsubscribe anytime."*

Article template: narrow prose column (65ch), sticky table of contents on desktop, author block (Vishal, photo, credentials — E-E-A-T for SEO), end-of-article contextual WhatsApp CTA.

### 3.6 Tools (`/tools`) — Phase 2

Grid of `ToolCard`s: Income-tax estimator (old vs new regime), HRA exemption calculator, Due-date calendar, GST rate finder. Each tool page: input form → instant result → *"Want this optimized for your situation? Chat with Vishal"* (pre-filled with tool context). Tools are the individual-audience lead magnet.

### 3.7 Contact (`/contact`)

1. **Page hero:** H1 *"Let's talk."* Subcopy: *"WhatsApp is fastest. Call if it's urgent. The form works too — I reply within one business day."* (Sets channel expectations explicitly.)
2. **Two-column layout:** Left — contact methods as `ContactMethodCard`s (WhatsApp, phone with hours, email, office address with map link + embedded map). Right — `EnquiryForm`: Name, Phone, Email (optional), "I need help with" (select: the four services + Not sure), Message. Submit: `Send enquiry`.
3. **Form success state:** inline confirmation *"Got it — I'll reply within one business day."* + *"Need a faster answer?"* WhatsApp button.
4. **Condensed FAQ** — 4 general questions (hours, remote clients, document handling, switching CAs).

---

## 4. Design System

### 4.1 Color palette

Premium = restraint: one ink, one accent, warm neutrals. Defined as Tailwind v4 `@theme` tokens in `app/globals.css`.

| Token | Hex | Use |
|---|---|---|
| `--color-ink-950` | `#0B1220` | Headlines, navbar text, CTA bands background |
| `--color-ink-900` | `#111A2E` | Primary buttons, footer background |
| `--color-ink-700` | `#2A3655` | Secondary text on dark |
| `--color-slate-600` | `#4B5563` | Body text |
| `--color-slate-400` | `#94A3B8` | Muted text, captions, metadata |
| `--color-accent-600` | `#0E9F6E` | Primary accent — CTAs, links, icons (emerald: prosperity/growth, harmonizes with WhatsApp green without being it) |
| `--color-accent-700` | `#0A7D57` | Accent hover |
| `--color-accent-50` | `#EAF7F1` | Accent tint backgrounds (icon chips, highlights) |
| `--color-cream-50` | `#FAF9F6` | Page background (warm off-white — warmer than pure white, key to the "calm" feel) |
| `--color-cream-100` | `#F3F1EC` | Alternate section background, credentials strip |
| `--color-white` | `#FFFFFF` | Cards, form fields |
| `--color-border` | `#E7E4DD` | Hairlines, card borders (warm gray, not blue-gray) |
| `--color-gold-500` | `#C9A227` | *Sparingly* — timeline markers, one-off premium accents. Never for buttons. |
| Semantic | `#DC2626` / `#0E9F6E` | Error / success |

**Ratio rule:** ~90% neutrals, 8% ink, 2% accent. If a screen feels dull, fix hierarchy/spacing before adding color.
**Contrast:** ink-950 on cream-50 ≈ 16:1; accent-600 on white ≈ 4.6:1 (AA for large text/icons — use `accent-700` for small text links).

### 4.2 Typography

| Role | Font | Notes |
|---|---|---|
| Display / H1–H2 | **Fraunces** (via `next/font/google`), 500–600 weight, `opsz` auto | The serif carries the "established professional" warmth; distinguishes the brand from every sans-only startup clone |
| UI / body / H3–H6 | **Geist Sans** (already in the project) | Clean, modern counterpoint |
| Numeric / data | Geist Sans with `tabular-nums` | Stats, calculators, tables |

**Scale** (desktop → mobile):

| Level | Size | Weight | Line-height | Tracking |
|---|---|---|---|---|
| H1 | 56 → 36px | Fraunces 550 | 1.05 | −0.02em |
| H2 | 40 → 30px | Fraunces 550 | 1.1 | −0.015em |
| H3 | 24 → 20px | Geist 600 | 1.25 | −0.01em |
| H4 | 18px | Geist 600 | 1.35 | 0 |
| Body-lg | 18px | Geist 400 | 1.65 | 0 |
| Body | 16px | Geist 400 | 1.6 | 0 |
| Small | 14px | Geist 400 | 1.5 | 0 |
| Eyebrow | 13px | Geist 600 | 1 | +0.08em, uppercase, accent-600 or slate-400 |

Prose max-width: `65ch`. Headline max-width: ~`20ch` — headlines that span the full container read as banners, not statements.

### 4.3 Spacing

4px base unit (Tailwind default). Section rhythm:

| Context | Desktop | Mobile |
|---|---|---|
| Section vertical padding | `py-24` (96px) / `py-32` for hero | `py-16` (64px) |
| Container | `max-w-6xl mx-auto px-6` (72rem) | `px-5` |
| Heading → body | `mt-4` | same |
| Body → CTA | `mt-8` | `mt-6` |
| Card internal padding | `p-8` | `p-6` |
| Grid gaps | `gap-8` | `gap-5` |

Rule: space *between* sections ≥ 2× space *within* a section's elements — grouping does hierarchy work so color doesn't have to.

### 4.4 Radius, borders, shadows

- **Radius:** buttons/inputs `rounded-lg` (8px) · cards `rounded-2xl` (16px) · pills/chips `rounded-full` · images `rounded-2xl`. Never mix radii within one component.
- **Borders:** 1px `--color-border` everywhere. Cards are **border-first, shadow-second** (Linear-style flatness).
- **Shadows (3 levels only):**
  - `shadow-xs`: `0 1px 2px rgb(11 18 32 / 0.05)` — resting cards
  - `shadow-md`: `0 4px 16px rgb(11 18 32 / 0.08)` — hover lift, dropdowns
  - `shadow-xl`: `0 12px 40px rgb(11 18 32 / 0.12)` — modals, mobile menu
  - Warm-tinted (ink-based, not black), always subtle. No glows.

### 4.5 Buttons

| Variant | Style | Use |
|---|---|---|
| Primary | `bg-ink-900 text-white`, hover `bg-ink-950` + translate-y −1px; **WhatsApp variant:** WhatsApp icon, hover shifts to `#1DA851` | Main conversion actions |
| Secondary | `border border-ink-900/20 text-ink-900 bg-transparent`, hover `bg-ink-900/5` | "Explore services", secondary paths |
| Ghost/link | accent-700 text + arrow, arrow slides 4px right on hover | "Learn more →" |
| On-dark | white filled + white ghost | CTA bands |

Sizes: lg `h-12 px-6 text-base` (heroes/bands), md `h-10 px-5 text-sm` (default), sm `h-9 px-4 text-sm`. All: `rounded-lg font-medium transition-all duration-200`, focus ring `ring-2 ring-accent-600 ring-offset-2`.

### 4.6 Forms

- Field: `h-11 rounded-lg border border-border bg-white px-3.5 text-base`, focus `border-accent-600 ring-2 ring-accent-600/20`. Label above (`text-sm font-medium text-ink-900 mb-1.5`), never placeholder-as-label.
- Error: border + message in red-600 with icon, `aria-describedby` wired. Optional fields marked "(optional)" — don't asterisk the required ones.
- Textarea `min-h-32`. Select via shadcn `Select` styled identically to inputs.

### 4.7 Cards

- **Base:** `bg-white border border-border rounded-2xl p-8 shadow-xs`.
- **Interactive** (service/audience/blog): + `transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:border-ink-900/15`; entire card is the link (`<Link>` wrapper, inner arrow animates).
- **Icon chip** inside cards: `size-11 rounded-lg bg-accent-50 text-accent-700 grid place-items-center` with 20px lucide icon.
- **Muted variant** (FAQ container): `bg-cream-100 border-transparent`.

### 4.8 Responsive behavior

Breakpoints: Tailwind defaults; design at 390px / 768px / 1280px.

| Pattern | Desktop | Mobile |
|---|---|---|
| Hero | 2-col 55/45 | Stacked, text first; portrait max-h-80 |
| Grids | 2×2 or 3-col | Single column (2-col only for tiny items like stats) |
| Navbar | Inline links + CTA button | Hamburger → full-screen sheet; call icon stays visible in bar |
| Process steps | Horizontal | Vertical with connecting line |
| Sticky CTA | Floating pill bottom-right after hero | Bottom action bar after 50% scroll |
| Tables (tools) | Table | Definition-list stacking |

Touch targets ≥ 44px. Test at 320px — nothing may overflow.

---

## 5. Component Library

Directory layout: `components/ui/*` (shadcn primitives) · `components/layout/*` · `components/sections/*` · `components/shared/*`.

| Component | Props (key) | Notes |
|---|---|---|
| `Navbar` | — | Sticky, `bg-cream-50/80 backdrop-blur` after scroll with bottom hairline; logo wordmark "CA Vishal [Surname]" (Fraunces), links: Services (dropdown w/ 4 items), About, Insights, Tools, Contact; right: primary WhatsApp button (md) |
| `MobileMenu` | — | shadcn `Sheet`, full-height, large links, WhatsApp + call buttons pinned bottom |
| `AnnouncementBar` | `message, href, until` | Seasonal deadline banner, dismissible, ink-950 bg |
| `Footer` | — | 4 cols: brand+disclaimer note, Services links, Pages, Contact (address/hours/phone); bottom row: © + ICAI member no. + Privacy/Disclaimer links |
| `HeroHome` | — | §3.1.1 |
| `PageHero` | `eyebrow, title, subtitle, cta?, image?` | All inner pages |
| `CredentialsStrip` | `items[]` | §3.1.2 |
| `AudienceSplit` | `cards[2]` | §3.1.3 |
| `ServiceCard` | `icon, title, promise, bullets[], href` | Grid + hub variants |
| `ServicesGrid` | `services[]` | 2×2 wrapper |
| `StatsBand` | `stats[{value,suffix,label}]` | Count-up on scroll-into-view (respect reduced-motion) |
| `DifferentiatorList` | `items[{lead,body}]` | Bold lead-in + sentence |
| `ProcessSteps` | `steps[{n,title,body}]` | Horizontal/vertical responsive |
| `DeliverablesGrid` | `items[]` | Check-icon 2-col list |
| `AudienceBullets` | `items[]` | "You…" statements |
| `FaqAccordion` | `items[{q,a}]` | shadcn `Accordion`, one open, chevron rotate, renders FAQPage JSON-LD |
| `CtaBand` | `title, subtitle, ctas` | Ink-950 full-width band |
| `MiniCta` | `text, cta` | Inline single-line prompt |
| `WhatsAppButton` | `message, size, variant` | Builds `wa.me` URL, sets `data-cta`; central place for the phone number |
| `FloatingActions` | — | Desktop pill / mobile action bar, IntersectionObserver reveal |
| `EnquiryForm` | — | §3.7; server action + zod validation |
| `ContactMethodCard` | `icon, label, value, href` | |
| `Timeline` | `entries[{year,title,body}]` | About page |
| `ValueCards` | `values[3]` | About page |
| `ProseSection` | `children` | 65ch typographic wrapper |
| `BlogCard` / `BlogCardFeatured` | `post` | Phase 2 |
| `ToolCard` | `tool` | Phase 2 |
| `NewsletterBand` | — | Phase 2 |
| `SectionHeading` | `eyebrow?, title, subtitle?, align` | Used by every section — build first |
| `SmoothScrollProvider` | `children` | Client component in root layout: instantiates Lenis, wires it to GSAP ticker + ScrollTrigger, handles anchor `scrollTo`, route-change scroll reset + `ScrollTrigger.refresh()`, and the `prefers-reduced-motion` bail-out (§6.2) |
| `AnimationController` | — | Single client component per page (or in layout): queries `[data-reveal]`, `[data-parallax]`, `[data-countup]`, `[data-draw]` attributes and builds all ScrollTriggers via `useGSAP`. Sections stay server components — they only carry data attributes, no client boundaries |
| `SocialProof` | reserved | Only if ICAI question (§0.2) resolves in favor |

**shadcn/ui to install:** `button, sheet, accordion, select, input, textarea, label, dropdown-menu, sonner` (toast for form feedback).

---

## 6. Visual Direction

### 6.1 The feel

**"A calm, well-lit office."** Warm paper-like background, ink typography, one confident green accent. It should feel closer to a beautifully typeset annual letter than a SaaS landing page — Stripe's discipline, Notion's warmth, none of Linear's darkness (dark UIs read cold/techy; wrong for a trust profession — dark is reserved for CTA bands and footer, where the inversion creates gravity at decision moments).

Three words: **Composed. Personal. Precise.**

### 6.2 Motion system — Lenis + GSAP ScrollTrigger

The site uses **buttery, scroll-driven motion as a brand signal**: Lenis smooth scrolling as the foundation, GSAP + ScrollTrigger for choreography. The bar is "seamless" — every animation flows out of the scroll itself, nothing pops or performs. Philosophy stays: motion confirms, never performs. A CA site earns trust with *composure* — so the motion language is slow-settling ease-outs and depth, never bounce, spin, or pinned scroll-jacking scenes.

**Stack:** `lenis` + `gsap` + `@gsap/react` (`useGSAP`).

**Lenis feel (global):**
- `duration: 1.1`, easing `(t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))` (expo-out settle — the "premium glide"), `smoothWheel: true`.
- **Touch stays native** (`syncTouch: false`): smoothed touch feels laggy and cheap on mobile; the glide is a desktop/trackpad luxury.
- Lenis drives ScrollTrigger: `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.add((t) => lenis.raf(t * 1000))` with `gsap.ticker.lagSmoothing(0)` — one RAF loop, zero jitter.
- Anchor links (`/services#business`, skip-link) go through `lenis.scrollTo(target, { offset: -80 })` to account for the sticky navbar.

**Choreography (entrance = play once; ambient = scrubbed):**

| Moment | Animation | Spec |
|---|---|---|
| Hero entrance (load) | One GSAP timeline: eyebrow fades → H1 reveals per-line (masked `yPercent: 110 → 0`) → subcopy + CTAs fade-up → portrait fades in with 1.03→1 scale settle | `power3.out`, ~70ms staggers, total ≤ 1.2s, starts only after fonts ready |
| Section reveals | Heading, then children fade-up 28px with stagger | `gsap.from`, `start: 'top 80%'`, `once: true`, duration 0.9, `power3.out`, stagger 0.08–0.12 |
| Card grids | Same reveal, staggered `from: 'start'` across the grid | Stagger `amount: 0.35` |
| Hero portrait + section background motifs | Gentle parallax drift | `yPercent: -6 to -8`, `scrub: 1` — depth without carnival |
| Stats count-up | Numbers roll up when band enters | ScrollTrigger `onEnter`, 1.2s, `snap` to integers, `tabular-nums` (no layout shift) |
| Process steps | Connecting line draws across (scaleX 0→1, `transform-origin: left`), step chips fade in as the line passes them | `scrub: 1` on the line; chips `once: true` |
| CTA bands | Band content fades-up; band background subtly brightens as it fills the viewport | Content once; background `scrub` |
| Navbar state | Blur + hairline toggled by a ScrollTrigger at 8px (not a raw scroll listener) | `toggleClass` |
| Floating CTA | Scale+fade in when a hero sentinel leaves the viewport | ScrollTrigger on the sentinel |

**Rules of restraint (what "seamless" does *not* mean):**
- **No pinned sections, no horizontal-scroll scenes, no scroll-jacking.** Wrong genre for a trust profession; they also wreck deadline-season mobile visitors.
- Scrub is reserved for *decorative* elements (motifs, parallax, line-draws). Content-bearing text always animates `once` and is fully readable the moment it lands.
- Everything animates `transform`/`opacity` only; `will-change` applied sparingly by GSAP.
- The page must be complete and readable with JS disabled — animations are `gsap.from` (content exists in final state in the HTML), never `gsap.to` from a CSS-hidden state.

**`prefers-reduced-motion` (non-negotiable):** don't instantiate Lenis (native scroll), skip all entrance timelines and scrubs (`gsap.set` to final states / early-return in the controller), stats render final values. Micro-interactions (hover, accordion) remain, at 0ms–150ms.

### 6.3 Hover states & transitions summary

Links: accent-700 underline slide-in. Nav links: opacity 70→100%. Cards: lift+border-darken. Images: none (no zoom-on-hover — dated). Page transitions: none (App Router default; fancy route transitions add nothing for this audience).

### 6.4 Iconography

**lucide-react**, 20px, 1.75 stroke, always inside accent-50 chips in cards. One icon per concept, literal not clever (calculator = tax, building = incorporation, shield-check = audit, trending-up = advisory).

### 6.5 Imagery & illustration

1. **Real photography of Vishal is the hero asset.** Commission a half-day shoot: 1 hero portrait (clean, warm light, plain backdrop, business casual — approachable, not stiff), 2–3 working shots (desk, on a call) for About/Insights. This replaces all stock photography. **No stock handshakes, no towers of files, no gavel-and-calculator clichés.**
2. **Abstract support graphics:** thin-line geometric motifs (ledger grids, subtle ascending lines) in border-color at low opacity as section backdrops — 5% texture, never competing with text.
3. **Illustrations:** avoid people-illustrations entirely (undermines the "real person" brand). If needed for Tools/Insights, use minimal line diagrams in ink+accent.
4. Blog covers (Phase 2): typographic cards on cream/ink with category color chips — consistent, zero photo-sourcing burden.

---

## 7. Developer Handoff

### 7.1 Project-level notes (this repo)

- **Read `node_modules/next/dist/docs/` before implementing** — repo's AGENTS.md warns this Next.js 16 build has breaking changes vs. training data. Verify: metadata API, `next/font`, Server Actions, `next/image` usage.
- **Tailwind v4:** no `tailwind.config.ts`. All tokens from §4 go in `app/globals.css` under `@theme` (e.g. `--color-ink-950: #0B1220;` → generates `bg-ink-950` etc.). Fonts wired via `--font-display` / `--font-sans` theme vars fed by `next/font` variables.
- **shadcn/ui not yet installed:** `npx shadcn@latest init` (choose CSS variables), then add the components in §5. Restyle primitives to §4 tokens immediately after install.
- **Fonts:** keep Geist (already configured in `app/layout.tsx`), add Fraunces via `next/font/google` with `variable: '--font-fraunces'`.
- All pages static (SSG) except the enquiry form's server action. Blog (Phase 2): MDX or file-based content.
- **Single source of truth for contact data:** `lib/site-config.ts` — phone, WhatsApp number, email, address, ICAI number, socials. `WhatsAppButton` and `Footer` read from it; the number must never be hardcoded twice.
- **Motion stack:** `npm i lenis gsap @gsap/react`. Architecture:
  - `SmoothScrollProvider` (client) wraps `{children}` in `app/layout.tsx`. Inside `useGSAP`: `new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })`; `lenis.on('scroll', ScrollTrigger.update)`; `gsap.ticker.add(t => lenis.raf(t * 1000))`; `gsap.ticker.lagSmoothing(0)`; destroy + `ScrollTrigger.killAll()` on unmount.
  - `gsap.registerPlugin(ScrollTrigger, useGSAP)` once in a shared `lib/gsap.ts`; import gsap only from there.
  - On route change (`usePathname` effect): `lenis.scrollTo(0, { immediate: true })` then `ScrollTrigger.refresh()` — stale triggers from the previous route are the classic App Router bug.
  - Sections remain **server components** and opt into motion via data attributes (`data-reveal`, `data-parallax="-8"`, `data-countup="800"`, `data-draw`); one `AnimationController` client component builds the triggers. Keeps the RSC tree clean and the animation vocabulary centralized.
  - `matchMedia('(prefers-reduced-motion: reduce)')` gate lives in the provider: skip Lenis entirely and early-return before building any trigger; use `gsap.matchMedia()` for the mobile-vs-desktop variants (e.g. no parallax under `lg`).
  - Lenis uses native scroll, so `position: sticky` (navbar, services sub-nav) works untouched. We use **no ScrollTrigger pinning** anywhere (§6.2 restraint rules), which also sidesteps every Lenis/pin edge case.
  - Hero entrance timeline waits on `document.fonts.ready` to avoid animating fallback-font line breaks.

### 7.2 Per-section handoff table

| Section | Component | Layout structure | Responsive | Key Tailwind notes | Accessibility |
|---|---|---|---|---|---|
| Navbar | `layout/Navbar` | `header > nav.max-w-6xl.flex.justify-between.h-16` | ≥lg inline; <lg Sheet | `sticky top-0 z-50 bg-cream-50/80 backdrop-blur-md` after scroll (state class) | `<nav aria-label="Main">`, skip-link before it, visible focus rings, Sheet traps focus |
| Hero | `sections/HeroHome` | `section.grid.lg:grid-cols-[1.2fr_1fr].gap-12.items-center` | Stack <lg, portrait `max-h-80` | `pt-32 pb-24`; portrait in `next/image` `priority` | H1 is the only h1; portrait alt "CA Vishal [Surname], Chartered Accountant"; CTA link has descriptive `aria-label` ("Chat with CA Vishal on WhatsApp") |
| Credentials strip | `CredentialsStrip` | `div.bg-cream-100 > ul.flex.justify-between` | 2×2 `grid-cols-2` <md | `text-sm text-slate-600`, dot separators `aria-hidden` | Semantic `<ul>` |
| Audience split | `AudienceSplit` | `grid.md:grid-cols-2.gap-8` | Stack <md | Cards `min-h-60`, whole-card `<Link>` | Card = one link, heading inside; arrow `aria-hidden` |
| Services grid | `ServicesGrid` | `grid.md:grid-cols-2.gap-8` | 1-col <md | `SectionHeading` above, `mt-12` to grid | Each card `<article>` with `h3` |
| Stats band | `StatsBand` | `grid.grid-cols-2.lg:grid-cols-4.gap-8.text-center` | 2×2 <lg | `font-display text-5xl tabular-nums` | Render real values in HTML (count-up is progressive enhancement); `aria-live` off |
| Process | `ProcessSteps` | `ol.grid.md:grid-cols-3.gap-8` | Vertical + left border line <md | Number chips `size-10 rounded-full bg-accent-50` | `<ol>` — order is semantic |
| FAQ | `FaqAccordion` | shadcn Accordion in `max-w-3xl.mx-auto` | Same | Muted card container | Radix handles ARIA; one `h2` for section, questions are buttons not headings; add FAQPage JSON-LD |
| CTA band | `CtaBand` | `section.bg-ink-950.text-white.text-center.py-20` | `py-14` mobile | Buttons: white filled + white ghost | Contrast AAA; focus ring offset color adjusted for dark bg |
| Floating CTA | `FloatingActions` | `fixed bottom-5 right-5` / mobile `fixed bottom-0 inset-x-0` bar | Pill ≥md, bar <md | `z-40`, ScrollTrigger on hero sentinel (§6.2) | `aria-label`, doesn't cover focused inputs (hide when form focused); bar respects `env(safe-area-inset-bottom)` |
| Enquiry form | `EnquiryForm` | `form.grid.gap-5.max-w-lg` | Full-width <md | Server action, zod, sonner toast | Labels wired, `aria-invalid` + `aria-describedby` on errors, submit disabled-state has `aria-busy`, success announced via `role="status"` |
| Footer | `layout/Footer` | `footer.bg-ink-950 > grid.md:grid-cols-4` | Accordion-free stack <md | `text-slate-400`, headings `text-white text-sm font-semibold` | `<footer>` landmark, address in `<address>` |

### 7.3 Cross-cutting accessibility & SEO checklist

- One `h1` per page; heading levels never skip.
- Color is never the only signal (errors get icons + text).
- All interactive elements keyboard-reachable with visible `:focus-visible` rings (§4.5).
- `prefers-reduced-motion` honored globally (§6.2).
- Metadata per page via Next Metadata API: unique title (`ITR & GST Filing in [City] | CA Vishal [Surname]`), description, OG image (typographic card with portrait).
- JSON-LD: `ProfessionalService` (or `AccountingService`) sitewide with address/phone/hours; `FAQPage` on service pages; `Article` + `Person` (Phase 2).
- `sitemap.ts` + `robots.ts` from launch. Lighthouse targets: ≥95 performance, 100 accessibility, 100 SEO on mobile.

### 7.4 Build order (recommended)

1. Tokens in `globals.css` (@theme) + fonts + `site-config.ts`
2. Motion foundation: `lib/gsap.ts`, `SmoothScrollProvider`, `AnimationController` with the `data-reveal` vocabulary (§7.1) — built early so every section lands animated, not retrofitted
3. shadcn init + primitives restyle → `Button`, `SectionHeading`, `WhatsAppButton`
4. `Navbar`, `Footer`, `CtaBand` (used everywhere)
5. Home top-to-bottom (incl. hero entrance timeline) → About → Service template + 4 pages → Services hub → Contact + form → legal pages
6. `FloatingActions`, announcement bar, JSON-LD, metadata, OG images
7. QA pass: 320px, keyboard-only, reduced-motion (Lenis off, reveals skipped), route-change ScrollTrigger refresh, Lighthouse

---

## Open questions for CA Vishal (blockers for real copy)

1. Full name, ICAI membership number, year of qualification, city.
2. Real numbers for the stats band (returns/year, clients, years).
3. WhatsApp number and whether WhatsApp Business (catalog/quick replies) is set up.
4. Decision on Google Reviews linking (§0.2).
5. Photoshoot feasibility (§6.5) — the spec assumes a real portrait; a placeholder ruins the solo-brand premise.
6. Office address + whether he serves clients remotely across India (affects copy and local SEO).
