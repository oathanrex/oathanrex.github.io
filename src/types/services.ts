import type { LucideIcon } from 'lucide-react';

export interface ServicePackage {
  id: string;
  name: string;
  tagline: string;
  /** Primary price in INR, displayed as "₹8,000+" */
  priceInr: number;
  /** Rough USD for international visitors. Keep null if unsure. */
  priceUsdApprox: number | null;
  timeline: string;
  bestFor: string;
  includes: string[];
  /** Honest scope limit — protects you from scope creep. */
  notIncluded?: string[];
  icon: LucideIcon;
  featured?: boolean;
  /** Prefilled email subject so replies arrive sorted. */
  emailSubject: string;
}

export interface ServiceProofPoint {
  value: string;
  label: string;
  note: string;
}
