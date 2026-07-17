/**
 * ONE source of truth for legal/disclaimer language. Never scatter conflicting
 * copy across components — reference these ids via <Disclaimer id="..."/>.
 */
export const DISCLAIMERS = {
  payment:
    "Estimated payments are for illustration only, based on a representative APR with approved credit, and are not an offer of credit. Actual terms are determined by our lending partners.",
  financing:
    "Financing is available and subject to lender approval and program requirements. Not all applicants will qualify. First-time buyer and ITIN programs may be available depending on lender and eligibility.",
  lenderApproval:
    "All financing is subject to credit review and final approval by third-party lenders. Approval, rate, and terms vary by applicant and program.",
  taxesFees:
    "Advertised prices exclude government fees and taxes, any finance charges, and any dealer document processing charge. See dealer for complete details.",
  availability:
    "Vehicle availability, pricing, and equipment are subject to change and prior sale. Please confirm availability before visiting.",
  pricingErrors:
    "While every effort is made to ensure accuracy, pricing or listing errors may occur. Deasa Auto Sales is not responsible for typographical errors and reserves the right to correct them.",
  tradeEstimate:
    "Any trade-in or vehicle value shown is an estimate only and is not a final offer. Final value is confirmed after an in-person appraisal.",
  warranty:
    "Warranty coverage, when applicable, is subject to the terms of the specific plan. Many used vehicles are sold as-is unless a written warranty is provided. See dealer for details.",
  credit:
    "Deasa Auto Sales does not collect or store Social Security numbers, ITINs, driver's licenses, pay stubs, bank statements, or credit-application details on this website. Secure applications are completed on our financing partner's protected platform.",
} as const;

export type DisclaimerId = keyof typeof DISCLAIMERS;

/**
 * Marketing claims that REQUIRE owner confirmation before production.
 * Surface this list in the readiness review; do not silently ship these as fact.
 */
export const CLAIMS_NEEDING_REVIEW: { claim: string; where: string; note: string }[] = [
  { claim: "Family-owned & local since 2021", where: "Home, About, Financing", note: "Confirm founding year and ownership language." },
  { claim: "Inspected, quality vehicles / 150-point inspection", where: "Home, VDP", note: "Confirm whether a formal inspection process/# of points is accurate." },
  { claim: "ITIN programs may be available", where: "Financing", note: "Confirm at least one active lender offers ITIN programs. Kept as 'may be available.'" },
  { claim: "First-time buyers welcome", where: "Financing", note: "Confirm lender programs support first-time buyers." },
  { claim: "Extended warranty / coverage available", where: "VDP", note: "Confirm which vehicles qualify; otherwise mark as-is." },
  { claim: "Representative APR used in payment calculator", where: "VDP calculator", note: "Set the representative APR value with the owner/lender before production." },
  { claim: "Hours of operation", where: "Header/Footer/Contact", note: "Confirm exact hours; currently from env placeholder." },
  { claim: "Se habla español / bilingual service", where: "Global", note: "Confirm Spanish-speaking staff availability." },
];

/** Representative APR used by the estimate calculator (illustration only). */
export const REPRESENTATIVE_APR = 0.089;
