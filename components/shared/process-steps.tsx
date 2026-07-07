type Step = { title: string; body: string };

/**
 * Numbered steps with a scroll-drawn connecting line (data-draw, §6.2).
 * Horizontal on desktop, vertical with a left rail on mobile.
 */
export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <div className="relative mt-12">
      <div
        data-draw
        aria-hidden="true"
        className="absolute left-5 top-5 hidden h-px w-[calc(100%-2.5rem)] bg-line md:block"
      />
      <ol
        data-reveal
        data-reveal-stagger
        className="grid gap-10 md:grid-cols-3 md:gap-8 lg:[&:has(>:nth-child(4))]:grid-cols-4"
      >
        {steps.map((step, i) => (
          <li key={i} className="relative flex gap-4 md:block">
            <div
              aria-hidden="true"
              className="absolute left-5 top-12 h-[calc(100%-1.5rem)] w-px -translate-x-1/2 bg-line md:hidden"
              style={i === steps.length - 1 ? { display: "none" } : undefined}
            />
            <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border border-line bg-accent-50 text-sm font-semibold text-accent-700 md:mb-5">
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-ink-950">{step.title}</h3>
              <p className="mt-2 leading-relaxed">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
