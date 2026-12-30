import type { ProcessStep } from "@/types/catalog";

/** Sits on a dark ground: a gold thread down the side on phones, across the top from lg up. */
export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="relative grid grid-cols-1 lg:grid-cols-5 lg:gap-6">
      {steps.map((step, index) => (
        <li key={step.step} className="relative flex gap-4 pb-6 last:pb-0 lg:flex-col lg:pb-0">
          {index < steps.length - 1 ? (
            <span
              aria-hidden="true"
              className="absolute top-11 bottom-0 left-[1.3rem] w-px bg-gold/50 lg:top-[1.35rem] lg:right-[-1.5rem] lg:bottom-auto lg:left-11 lg:h-px lg:w-auto"
            />
          ) : null}
          <span className="relative z-10 flex size-11 shrink-0 items-center justify-center border border-gold bg-warm-black font-heading text-lg text-gold-muted">
            {step.step}
          </span>
          <div>
            <h3 className="font-heading text-xl text-ivory">{step.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-ivory/80">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
