"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig, waLink } from "@/lib/site-config";
import { WhatsAppIcon } from "@/components/shared/whatsapp-button";
import { ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

/**
 * Sticky conversion actions (DESIGN_SPEC.md §2.4): desktop pill bottom-right,
 * mobile bottom action bar. Appears only after the hero scrolls away — the
 * hero has its own CTA and shouldn't compete with itself.
 */
export function FloatingActions() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const onScroll = () => setVisible(window.scrollY > 480);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    const st = ScrollTrigger.create({
      start: 480,
      onUpdate: (self) => setVisible(self.scroll() > 480),
      onToggle: (self) => setVisible(self.isActive),
    });
    return () => st.kill();
  }, []);

  const message =
    "Hi Vishal, I found your website and would like to discuss my requirements.";

  return (
    <>
      {/* Desktop pill */}
      <a
        href={waLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="floating-pill"
        aria-label="Chat with CA Vishal on WhatsApp"
        className={cn(
          "fixed bottom-5 right-5 z-40 hidden items-center gap-2.5 rounded-full bg-ink-950 py-3 pl-4 pr-5 text-sm font-medium text-white shadow-xl transition-all duration-300 hover:bg-[#1da851] md:inline-flex",
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        )}
      >
        <WhatsAppIcon className="size-5" />
        Chat on WhatsApp
      </a>

      {/* Mobile action bar */}
      <div
        role="region"
        aria-label="Contact actions"
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_auto] gap-2 border-t border-line bg-cream-50/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md transition-transform duration-300 md:hidden",
          visible ? "translate-y-0" : "translate-y-full"
        )}
      >
        <a
          href={waLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="floating-bar"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-ink-900 text-base font-medium text-white"
        >
          <WhatsAppIcon className="size-5" />
          Chat on WhatsApp
        </a>
        <a
          href={`tel:${siteConfig.phone}`}
          data-cta="floating-bar-call"
          aria-label={`Call ${siteConfig.name}`}
          className="grid size-12 place-items-center rounded-lg border border-ink-900/20 bg-white text-ink-900"
        >
          <Phone className="size-5" />
        </a>
      </div>
    </>
  );
}
