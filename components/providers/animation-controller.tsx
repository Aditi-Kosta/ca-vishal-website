"use client";

import { usePathname } from "next/navigation";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Single client-side animation controller (DESIGN_SPEC.md §6.2 / §7.1).
 * Sections stay server components and opt in via data attributes:
 *
 *   data-reveal            fade-up once when scrolled into view
 *   data-reveal-stagger    stagger the element's direct children instead
 *   data-parallax="-8"     scrubbed yPercent drift (decorative only)
 *   data-countup="800"     number rolls up on enter (element text = final value)
 *   data-draw              scaleX 0→1 line draw, scrubbed
 *   data-hero-item         hero entrance timeline member (staggered on load)
 *   data-hero-portrait     hero portrait scale-settle
 *
 * Content is present in the SSR HTML in its final state (`gsap.from` only),
 * so the page is complete without JS and under reduced motion.
 */
export function AnimationController() {
  const pathname = usePathname();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // Hero entrance — waits for fonts so lines don't reflow mid-animation.
      const heroItems = gsap.utils.toArray<HTMLElement>("[data-hero-item]");
      const portrait = document.querySelector<HTMLElement>("[data-hero-portrait]");
      if (heroItems.length) {
        gsap.set(heroItems, { autoAlpha: 0, y: 24 });
        if (portrait) gsap.set(portrait, { autoAlpha: 0, scale: 1.03 });
        document.fonts.ready.then(() => {
          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
          tl.to(heroItems, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.07 });
          if (portrait) {
            tl.to(portrait, { autoAlpha: 1, scale: 1, duration: 1 }, 0.25);
          }
        });
      }

      // Scroll reveals — play once, content-bearing, never scrubbed.
      // fromTo (not from) with an explicit end state: a bare gsap.from()
      // infers its "natural" end from the element's current style, so under
      // StrictMode's double-invoked effect the second pass reads the already
      // hidden children and animates 0 -> 0, leaving staggered cards stuck
      // invisible. An explicit { autoAlpha: 1 } makes the reveal idempotent.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const targets = el.hasAttribute("data-reveal-stagger")
          ? Array.from(el.children)
          : [el];
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.1,
            overwrite: "auto",
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          }
        );
      });

      // Decorative parallax — scrubbed.
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || "-6");
        gsap.to(el, {
          yPercent: amount,
          ease: "none",
          scrollTrigger: { trigger: el, scrub: 1 },
        });
      });

      // Stat count-ups — number is already in the HTML; roll up from 0 once.
      gsap.utils.toArray<HTMLElement>("[data-countup]").forEach((el) => {
        const end = parseFloat(el.dataset.countup || el.textContent || "0");
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 1.2,
          ease: "power1.out",
          onUpdate: () => {
            el.textContent = Math.round(obj.v).toLocaleString("en-IN");
          },
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // Process connecting line — draws with the scroll.
      gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          transformOrigin: "left center",
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top 75%",
            end: "bottom 55%",
            scrub: 1,
          },
        });
      });
    },
    { dependencies: [pathname] }
  );

  return null;
}
