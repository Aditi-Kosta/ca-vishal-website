"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";
import { services } from "@/lib/services";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { ScrollTrigger } from "@/lib/gsap";

const links = [
  { href: "/about", label: "About" },
  { href: "/tools/hra-calculator", label: "Tools" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 8,
      onUpdate: (self) => setScrolled(self.scroll() > 8),
      onToggle: (self) => setScrolled(self.isActive),
    });
    return () => st.kill();
  }, []);

  // Close the sheet and services dropdown on navigation, lock scroll while the sheet is open.
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-line bg-cream-50/80 backdrop-blur-md"
          : "border-b border-transparent"
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="container-site flex h-16 items-center justify-between"
      >
        <Link
          href="/"
          className="font-display text-xl font-semibold tracking-tight text-ink-950"
        >
          {siteConfig.name}
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 lg:flex">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            onFocus={() => setServicesOpen(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setServicesOpen(false);
              }
            }}
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-ink-900/70 transition-colors hover:text-ink-950"
            >
              Services
              <ChevronDown
                className={cn(
                  "size-3.5 transition-transform",
                  servicesOpen && "rotate-180"
                )}
              />
            </Link>
            <div
              className={cn(
                "absolute left-0 top-full pt-2 transition-all duration-200",
                servicesOpen ? "visible opacity-100" : "invisible opacity-0"
              )}
            >
              <div className="w-72 rounded-2xl border border-line bg-white p-2 shadow-md">
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-cream-100"
                  >
                    <s.icon className="mt-0.5 size-4.5 shrink-0 text-accent-700" />
                    <span>
                      <span className="block text-sm font-medium text-ink-950">
                        {s.name}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-ink-900/70 transition-colors hover:text-ink-950"
            >
              {l.label}
            </Link>
          ))}
          <WhatsAppButton
            message="Hi Vishal, I found your website and would like to discuss my requirements."
            cta="navbar"
            size="md"
            className="ml-3"
          />
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={`tel:${siteConfig.phone}`}
            aria-label={`Call ${siteConfig.name}`}
            data-cta="navbar-call"
            className="grid size-10 place-items-center rounded-lg border border-line bg-white text-ink-900"
          >
            <Phone className="size-4.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-10 place-items-center rounded-lg border border-line bg-white text-ink-900"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col overflow-y-auto bg-cream-50 shadow-xl lg:hidden">
          <div className="container-site flex-1 py-8">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-mute">
              Services
            </p>
            <div className="mt-3 space-y-1">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="flex items-center gap-3 rounded-xl px-2 py-3 text-lg font-medium text-ink-950"
                >
                  <s.icon className="size-5 text-accent-700" />
                  {s.name}
                </Link>
              ))}
            </div>
            <div className="mt-6 space-y-1 border-t border-line pt-6">
              {[{ href: "/services", label: "All services" }, { href: "/about", label: "About" }, { href: "/tools/hra-calculator", label: "Tools" }, { href: "/contact", label: "Contact" }].map(
                (l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="block rounded-xl px-2 py-3 text-lg font-medium text-ink-950"
                  >
                    {l.label}
                  </Link>
                )
              )}
            </div>
          </div>
          <div className="container-site grid grid-cols-2 gap-3 border-t border-line py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <WhatsAppButton
              message="Hi Vishal, I found your website and would like to discuss my requirements."
              cta="mobile-menu"
              size="lg"
              label="WhatsApp"
            />
            <a
              href={`tel:${siteConfig.phone}`}
              data-cta="mobile-menu-call"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-ink-900/20 px-6 text-base font-medium text-ink-900"
            >
              <Phone className="size-4.5" />
              Call now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}