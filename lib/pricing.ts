/**
 * ONE source of truth for the estimate figures used in the price breakdown and
 * payment calculator. Every value here is UNCONFIRMED until the owner/lender
 * verifies it — do not invent final production numbers. Components must render
 * these as clearly-labeled estimates and never as authoritative totals.
 */
import { REPRESENTATIVE_APR } from "./disclaimers";

export const PRICING = {
  apr: { value: REPRESENTATIVE_APR, confirmed: false, label: "Representative APR — illustration only" },
  taxRate: { value: 0.09375, confirmed: false, label: "Estimated sales tax (San Mateo County) — confirm by address" },
  registration: { value: 450, confirmed: false, label: "Estimated DMV registration & gov. fees — varies" },
  docFee: { value: 85, confirmed: false, label: "Dealer document fee (CA maximum) — confirm actual" },
} as const;

export interface PriceBreakdown {
  price: number;
  tax: number;
  registration: number;
  docFee: number;
  total: number;
  /** true while any component figure is unconfirmed — drives the "estimate" labeling. */
  estimated: boolean;
}

export function priceBreakdown(price: number): PriceBreakdown {
  const tax = price * PRICING.taxRate.value;
  const registration = PRICING.registration.value;
  const docFee = PRICING.docFee.value;
  return {
    price,
    tax,
    registration,
    docFee,
    total: price + tax + registration + docFee,
    estimated: !(PRICING.taxRate.confirmed && PRICING.registration.confirmed && PRICING.docFee.confirmed),
  };
}
