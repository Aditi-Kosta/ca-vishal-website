"use client";

import Link from "next/link";
import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="pb-24 pt-36 sm:pt-44">
      <div className="container-site max-w-[55ch]">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-700">
          404
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink-950 sm:text-5xl text-balance">
          Page not found.
        </h1>
        <p className="mt-5 text-lg leading-relaxed">
          The page you&rsquo;re looking for doesn&rsquo;t exist or may have
          moved. Here are a couple of places to get back on track.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className={buttonClasses("primary", "lg")}>
            Go to homepage
          </Link>
          <Link href="/services" className={buttonClasses("secondary", "lg")}>
            View services
          </Link>
        </div>
      </div>
    </section>
  );
}