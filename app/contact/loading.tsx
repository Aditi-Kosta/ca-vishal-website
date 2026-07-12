"use client";

export default function ContactLoading() {
  return (
    <section className="pb-24 pt-36 sm:pt-44">
      <div className="container-site">
        {/* Hero skeleton */}
        <div className="h-3 w-16 animate-pulse rounded bg-line" />
        <div className="mt-4 h-12 w-48 animate-pulse rounded-lg bg-line" />
        <div className="mt-5 h-5 w-80 animate-pulse rounded bg-line" />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          {/* Contact method cards skeleton */}
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-xs"
              >
                <div className="size-11 shrink-0 animate-pulse rounded-lg bg-line" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-24 animate-pulse rounded bg-line" />
                  <div className="h-3 w-40 animate-pulse rounded bg-line" />
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-line bg-white p-5 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="size-11 shrink-0 animate-pulse rounded-lg bg-line" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-16 animate-pulse rounded bg-line" />
                  <div className="h-3 w-56 animate-pulse rounded bg-line" />
                </div>
              </div>
            </div>
          </div>

          {/* Form skeleton */}
          <div className="grid gap-5 rounded-2xl border border-line bg-white p-8 shadow-xs">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-1.5">
                <div className="h-3.5 w-16 animate-pulse rounded bg-line" />
                <div className="h-11 w-full animate-pulse rounded-lg bg-line" />
              </div>
            ))}
            <div className="space-y-1.5">
              <div className="h-3.5 w-20 animate-pulse rounded bg-line" />
              <div className="h-32 w-full animate-pulse rounded-lg bg-line" />
            </div>
            <div className="h-12 w-full animate-pulse rounded-lg bg-line" />
          </div>
        </div>
      </div>
    </section>
  );
}