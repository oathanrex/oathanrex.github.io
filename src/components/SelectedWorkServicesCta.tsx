import { ArrowRight } from 'lucide-react';
/**
 * Small conversion strip that turns the flagship showcase into a lead source.
 * Drop this right after the flagship grid inside SelectedWork.tsx.
 */
export function SelectedWorkServicesCta({
  onOpenProjectBrief,
}: {
  onOpenProjectBrief?: () => void;
}) {
  return (
    <div className="surface-panel mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div>
        <p className="text-sm font-semibold text-[var(--brand-fg)]">
          Need any of these customised for your own site?
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[var(--brand-muted)]">
          Fixed scope, fixed price, 3&ndash;5 days. From ₹8,000 &mdash; with the same zero-upload
          approach.
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <a
          href="#services"
          className="btn-primary focus-ring inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 text-sm"
        >
          <span>See packages</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        {onOpenProjectBrief ? (
          <button
            type="button"
            onClick={onOpenProjectBrief}
            className="focus-ring inline-flex min-h-[44px] items-center rounded-full border border-[var(--brand-border)] px-4 py-2.5 text-sm text-[var(--brand-fg)] transition-colors hover:bg-[var(--brand-well)]"
          >
            Send a brief
          </button>
        ) : null}
      </div>
    </div>
  );
}
