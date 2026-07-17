/**
 * SubmissionProvider — one swap point for lead submissions (sell / trade /
 * test-drive). Staging uses the local mock endpoints (`/api/leads/*`), which
 * already console-log and are structured to forward to GoHighLevel / webhook /
 * email / DealerCenter once a destination is chosen (SUBMISSION_MODE + the
 * server route's LEADS_WEBHOOK_URL). Forms depend only on this interface.
 *
 * Never accepts regulated data — sell/trade/test-drive payloads are
 * non-sensitive contact + vehicle details only. Credit applications go to
 * DealerCenter's secure platform, never here.
 */
export type SubmissionKind = "sell_car" | "trade_in" | "test_drive";

export interface SubmissionResult {
  ok: boolean;
  error?: string;
}

export interface SubmissionProvider {
  readonly name: string;
  submit(kind: SubmissionKind, payload: Record<string, unknown>): Promise<SubmissionResult>;
}

const ENDPOINT: Record<SubmissionKind, string> = {
  sell_car: "/api/leads/sell-car",
  trade_in: "/api/leads/trade-in",
  test_drive: "/api/leads/test-drive",
};

/** Staging implementation: posts to the app's own mock endpoints. */
class LocalSubmissionProvider implements SubmissionProvider {
  readonly name = "local";
  async submit(kind: SubmissionKind, payload: Record<string, unknown>): Promise<SubmissionResult> {
    try {
      const res = await fetch(ENDPOINT[kind], {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) return { ok: false, error: `status_${res.status}` };
      const json = (await res.json()) as { ok?: boolean };
      return { ok: !!json.ok };
    } catch {
      return { ok: false, error: "network_error" };
    }
  }
}

let instance: SubmissionProvider | null = null;

/** Single swap point. Today: local. Future: WebhookProvider / EmailProvider / DealerCenterProvider. */
export function getSubmissionProvider(): SubmissionProvider {
  if (instance) return instance;
  // All modes currently route through the local endpoints, which own the
  // real destination decision server-side. Kept explicit for the future swap.
  instance = new LocalSubmissionProvider();
  return instance;
}
