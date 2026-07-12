"use client";

import { useEffect } from "react";
import { buttonClasses } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="pb-24 pt-36 sm:pt-44">
      <div className="container-site max-w-[55ch]">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-accent-700">
          Something went wrong
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium tracking-tight text-ink-950 sm:text-5xl">
          An unexpected error occurred.
        </h1>
        <p className="mt-5 text-lg leading-relaxed">
          This is almost always temporary. Hit &ldquo;Try again&rdquo; and it
          should be back to normal. If it keeps happening, reach out on
          WhatsApp and it will be sorted promptly.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <button onClick={reset} className={buttonClasses("primary", "lg")}>
            Try again
          </button>
          <a href="/" className={buttonClasses("secondary", "lg")}>
            Go to homepage
          </a>
        </div>
      </div>
    </section>
  );
}