# Marketing Claims Requiring Owner Confirmation

These appear in the UI and should be confirmed (or adjusted) before production. They are
centralized/flagged in `lib/disclaimers.ts` (`CLAIMS_NEEDING_REVIEW`).

| Claim | Where | Note |
|---|---|---|
| "Family-owned & local since 2021" | Home, About, Financing | Confirm founding year + ownership wording. |
| "Inspected, quality vehicles" | Home, VDP | Confirm whether a formal inspection process (e.g. point count) is accurate. |
| "ITIN Programs May Be Available" | Financing | Confirm ≥1 active lender offers ITIN programs (kept as "may be available"). |
| "First-Time Buyers Welcome" | Financing | Confirm lender support for first-time buyers. |
| "Extended coverage available" | VDP (warranty) | Confirm which vehicles qualify; otherwise mark as-is. |
| Representative APR in calculator | VDP | Set the real representative APR with owner/lender. |
| Hours of operation | Header/Footer/Contact | Currently env placeholder — confirm exact hours. |
| "Se habla español" / bilingual service | Global | Confirm Spanish-speaking staff availability. |

## Approved financing language used (allowed)
Financing Available · Explore Your Options · All Credit Situations Considered ·
First-Time Buyers Welcome · ITIN Programs May Be Available · Subject to lender approval and program requirements

## Forbidden language — confirmed ABSENT (build-checked)
Guaranteed Approval · Everyone Approved · No One Is Denied · any absolute approval claim
