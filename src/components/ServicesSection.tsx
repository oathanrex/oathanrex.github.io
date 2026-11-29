import { ArrowRight, Check, ChevronDown, Clock, Mail, Minus, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import {
  OATHANREX_SERVICES_INTRO,
  SERVICE_FAQ,
  SERVICE_PACKAGES,
  SERVICE_PROOF_POINTS,
} from '../data/servicesData';
import { OATHANREX_CONTACT } from '../data/portfolioData';
import type { ServicePackage } from '../types/services';

interface ServicesSectionProps {
  onOpenProjectBrief: () => void;
}

/** ₹8,000 → "₹8,000"  ·  ₹25,000 → "₹25,000+" */
const formatInr = (value: number) => `₹${value.toLocaleString('en-IN')}+`;

const mailto = (subject: string) =>
  `mailto:${OATHANREX_CONTACT.email}?subject=${encodeURIComponent(subject)}`;

function PackageCard({
  pkg,
  onOpenProjectBrief,
}: {
  pkg: ServicePackage;
  onOpenProjectBrief: () => void;
}) {
  const Icon = pkg.icon;

  return (
    <article
      className={`surface-panel relative flex h-full flex-col p-6 sm:p-7 ${
        pkg.featured ? 'ring-1 ring-[var(--brand-accent)]/45' : ''
      }`}
      aria-labelledby={`service-${pkg.id}-title`}
    >
      {pkg.featured ? (
        <span className="absolute right-5 top-5 rounded-full bg-[var(--brand-accent-soft)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--brand-accent-ink)]">
          Most picked
        </span>
      ) : null}

      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--brand-well)] text-[var(--brand-accent-ink)]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>

      <h3
        id={`service-${pkg.id}-title`}
        className="mt-4 text-lg font-semibold text-[var(--brand-fg)]"
      >
        {pkg.name}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-[var(--brand-muted)]">{pkg.tagline}</p>

      <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-display text-2xl font-bold text-[var(--brand-fg)]">
          {formatInr(pkg.priceInr)}
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--brand-muted)]">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          {pkg.timeline}
        </span>
        {pkg.priceUsdApprox ? (
          <span className="text-xs text-[var(--brand-muted)]">≈ ${pkg.priceUsdApprox} USD</span>
        ) : null}
      </div>

      <p className="mt-4 text-xs uppercase tracking-[0.12em] text-[var(--brand-muted)]">
        Best for
      </p>
      <p className="mt-1 text-sm text-[var(--brand-fg)]/90">{pkg.bestFor}</p>

      <ul className="mt-5 space-y-2.5 text-sm text-[var(--brand-fg)]/90">
        {pkg.includes.map((item) => (
          <li key={item} className="flex gap-2.5">
            <Check
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent-ink)]"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
        {pkg.notIncluded?.map((item) => (
          <li key={item} className="flex gap-2.5 text-[var(--brand-muted)]">
            <Minus className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <span className="sr-only">Not included: </span>
              {item}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-1 items-end">
        <div className="flex w-full flex-wrap gap-2">
          <a
            href={mailto(pkg.emailSubject)}
            className={`${
              pkg.featured ? 'btn-primary' : 'btn-secondary'
            } focus-ring inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 px-4 py-2.5 text-sm`}
            aria-label={`Email about the ${pkg.name} package`}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Book this</span>
          </a>
          <button
            type="button"
            onClick={onOpenProjectBrief}
            className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[var(--brand-border)] px-4 py-2.5 text-sm text-[var(--brand-fg)] transition-colors hover:bg-[var(--brand-well)]"
          >
            <span>Brief</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-[var(--brand-border)] last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="focus-ring flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="text-sm font-medium text-[var(--brand-fg)]">{q}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[var(--brand-muted)] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>
      <div
        className={`grid transition-all duration-200 ease-[var(--ease-brand)] ${
          open ? 'grid-rows-[1fr] pb-4 opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--brand-muted)]">{a}</p>
        </div>
      </div>
    </div>
  );
}

export function ServicesSection({ onOpenProjectBrief }: ServicesSectionProps) {
  return (
    <section id="services" className="section-shell" aria-labelledby="services-heading">
      <div className="layout-container">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow-label">{OATHANREX_SERVICES_INTRO.eyebrow}</p>
            <h2 id="services-heading" className="section-heading">
              {OATHANREX_SERVICES_INTRO.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--brand-muted)] sm:text-base">
              {OATHANREX_SERVICES_INTRO.subheading}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--brand-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {OATHANREX_SERVICES_INTRO.responseTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[var(--brand-accent-ink)]" aria-hidden="true" />
              {OATHANREX_SERVICES_INTRO.slotsNote}
            </span>
          </div>
        </div>

        {/* Proof row */}
        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SERVICE_PROOF_POINTS.map((point) => (
            <div key={point.label} className="rounded-xl bg-[var(--brand-well)] p-4">
              <dt className="text-xs text-[var(--brand-muted)]">{point.label}</dt>
              <dd className="mt-1">
                <span className="font-display text-xl font-bold text-[var(--brand-fg)]">
                  {point.value}
                </span>
                <span className="mt-0.5 block text-[11px] text-[var(--brand-muted)]">
                  {point.note}
                </span>
              </dd>
            </div>
          ))}
        </dl>

        {/* Packages */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {SERVICE_PACKAGES.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} onOpenProjectBrief={onOpenProjectBrief} />
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h3 className="font-display text-lg font-semibold text-[var(--brand-fg)]">
              Before you pay
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--brand-muted)]">
              The six questions every buyer asks. If something is still unclear, email me — a
              clear answer costs nothing.
            </p>
            <a
              href={mailto('Question before booking')}
              className="btn-secondary focus-ring mt-4 inline-flex min-h-[44px] items-center gap-2 px-4 py-2.5 text-sm"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Ask a question</span>
            </a>
          </div>

          <div className="lg:col-span-8">
            <div className="surface-panel px-5 py-2 sm:px-6">
              {SERVICE_FAQ.map((item) => (
                <FaqItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
