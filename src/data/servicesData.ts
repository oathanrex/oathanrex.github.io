import { Bug, Gauge, ImageIcon, Layers, Sparkles, Wrench } from 'lucide-react';
import type { ServicePackage, ServiceProofPoint } from '../types/services';

export const OATHANREX_SERVICES_INTRO = {
  eyebrow: 'Services',
  heading: 'Hire me for the thing I already shipped 63 times',
  subheading:
    'Fixed-scope builds for document-scan, image and browser-performance problems. Every project runs 100% in the browser — no uploads, no server bill, no GDPR paperwork.',
  responseTime: 'Replies within 1 business day',
  slotsNote: '2 project slots open this month',
} as const;

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'custom-image-tool',
    name: 'Custom Browser Tool',
    tagline: 'One focused tool, shipped and installed on your site.',
    priceInr: 8000,
    priceUsdApprox: 99,
    timeline: '3–5 days',
    bestFor: 'Cyber cafés, photo studios, exam-form agents, single-page SaaS add-ons',
    includes: [
      'One tool (crop / compress / resize / convert / merge / watermark — pick one)',
      'Runs fully client-side: zero uploads, zero backend',
      'Your branding, colours and domain',
      'Mobile-first (tested at 360 px), keyboard + screen-reader accessible',
      'Static build you can drop on GitHub Pages, Netlify or your own host',
    ],
    notIncluded: ['User accounts', 'Payment integration', 'Bulk enterprise API'],
    icon: Wrench,
    emailSubject: 'Custom browser tool — project enquiry',
  },
  {
    id: 'full-tool-site',
    name: 'Tool Site Sprint',
    tagline: 'A complete multi-tool site with SEO, PWA and i18n — launch-ready.',
    priceInr: 25000,
    priceUsdApprox: 299,
    timeline: '2–3 weeks',
    bestFor: 'Founders launching a niche utility site, agencies adding a tools section',
    includes: [
      'Up to 6 tools sharing one client-side engine',
      'SEO scaffolding: sitemap, robots, canonical, OpenGraph, JSON-LD',
      'Installable PWA with offline fallback + update flow',
      'English + Hindi (hreflang, x-default) if you need it',
      'Performance budget enforced (JS gzip cap, Lighthouse target agreed upfront)',
      '1 round of revisions + handover session',
    ],
    notIncluded: ['Content writing', 'Ongoing hosting costs', 'Ad network approval'],
    icon: Layers,
    featured: true,
    emailSubject: 'Tool site sprint — project enquiry',
  },
  {
    id: 'browser-performance',
    name: 'Performance & Fix Pass',
    tagline: 'Your existing site, measured, fixed and proven with numbers.',
    priceInr: 12000,
    priceUsdApprox: 149,
    timeline: '4–7 days',
    bestFor: 'Sites with a red Lighthouse score, slow LCP or layout-shift complaints',
    includes: [
      'Before/after audit with real measurements (LCP, CLS, TBT, gzip budgets)',
      'Bundle diet: dead code, unminified deps, oversized fonts and images',
      'Render fixes: layout shift, long tasks, main-thread blocking',
      'A written report you can hand to your own developer if you prefer',
    ],
    notIncluded: ['Full redesign', 'Backend/database tuning'],
    icon: Gauge,
    emailSubject: 'Performance fix pass — site enquiry',
  },
  {
    id: 'ui-experiment',
    name: 'Signature UI Build',
    tagline: 'The liquid-glass / canvas work from my CodePen, productionised.',
    priceInr: 9000,
    priceUsdApprox: 109,
    timeline: '3–5 days',
    bestFor: 'Landing-page heroes, product reveals, portfolio centrepieces',
    includes: [
      'SVG displacement glass, chromatic refraction or canvas particle field',
      'Productionised: respects reduced-motion, degrades on unsupported browsers',
      'Sits inside your existing stack (React, Vue, plain HTML)',
      'Ships under a measured frame-time budget on mid-range Android',
    ],
    notIncluded: ['3D asset creation', 'Video production'],
    icon: Sparkles,
    emailSubject: 'Signature UI build — project enquiry',
  },
];

/** Small, honest proof row — numbers come from your live public profiles. */
export const SERVICE_PROOF_POINTS: ServiceProofPoint[] = [
  { value: '63', label: 'live browser apps', note: 'zero-install, GitHub Pages' },
  { value: '99', label: 'public repositories', note: 'JavaScript · TypeScript · Python' },
  { value: '0', label: 'server uploads', note: 'everything runs on-device' },
  { value: '24h', label: 'reply time', note: 'one business day, every enquiry' },
];

/**
 * Common worries buyers have before paying a stranger online.
 * Answering these on-page removes the biggest reason people leave.
 */
export const SERVICE_FAQ = [
  {
    q: 'How do we start?',
    a: 'You send one email with the problem and a deadline. I reply within a business day with a fixed price, exact scope and a start date. No discovery-call theatre unless you want one.',
  },
  {
    q: 'How does payment work?',
    a: '50% to book the slot, 50% on delivery. UPI or bank transfer for India, and a payment link for international clients.',
  },
  {
    q: 'What if it is not what I expected?',
    a: 'Every package includes at least one revision round. If the first delivery misses the written scope entirely, you pay nothing for that stage.',
  },
  {
    q: 'Do you upload my files anywhere?',
    a: 'No — and that is the whole point. Tools run in the browser on the visitor\u2019s device. Your documents never touch a server, mine included.',
  },
  {
    q: 'Can you work with my existing codebase?',
    a: 'Usually yes if it is React, Vue, plain HTML/JS or TypeScript. If the codebase is a different shape, I will say so in the first reply instead of guessing.',
  },
  {
    q: 'Do you do maintenance after delivery?',
    a: 'Yes, optionally. A fixed monthly care plan covers dependency updates, browser-breakage fixes and small tweaks. Priced per project, not per hour.',
  },
] as const;

/** Rounded icon used in the trust row under the pricing cards. */
export const SERVICE_TRUST_ICONS = { Bug, ImageIcon };
