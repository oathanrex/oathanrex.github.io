import { ArrowRight } from 'lucide-react';

/**
 * Problem-first line for the Hero section.
 * The current hero says what you build; buyers search for the problem they have.
 * Place this directly under the hero subheading (before the CTA buttons).
 */
export function HeroProblemLine() {
  return (
    <div className="mt-5 flex flex-col gap-2 rounded-xl border border-[var(--brand-border)] bg-[var(--brand-well)]/60 p-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <p className="text-sm leading-relaxed text-[var(--brand-fg)]/90">
        <span className="font-semibold text-[var(--brand-fg)]">Hiring me:</span>{' '}
        skewed document scans, slow image tools, or a landing page that needs a signature effect.
      </p>
      <a
        href="#services"
        className="focus-ring inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--brand-accent-ink)] hover:underline"
      >
        <span>Fixed-price packages</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  );
}
