"use client";
import { useT } from "@/lib/i18n/context";
import { usePreferences } from "@/lib/preferences/context";
import { Container, Readout } from "@/components/ui/primitives";
import { VehicleCard } from "@/components/VehicleCard";
import type { Vehicle } from "@/lib/inventory/types";

/**
 * "Pick up where you left off." Renders the customer's recently-viewed vehicles.
 * Client-only + hydration-gated so it never causes an SSR mismatch and simply
 * doesn't appear for first-time / no-signal visitors.
 *
 * Staging maps recently-viewed ids against the vehicles passed from the page.
 * With the real feed, swap to a getByStock lookup for ids not in the batch.
 */
export function ContinueStrip({ vehicles }: { vehicles: Vehicle[] }) {
  const t = useT();
  const prefs = usePreferences();
  if (!prefs.hydrated) return null;

  const byId = new Map(vehicles.map((v) => [v.stockNumber, v]));
  const recent = prefs.recentlyViewed().map((id) => byId.get(id)).filter(Boolean) as Vehicle[];
  if (recent.length === 0) return null;

  return (
    <section className="section section--continue">
      <Container>
        <Readout>{t("pref.continueTitle")}</Readout>
        <p className="section-sub">{t("pref.continueSub")}</p>
        <div className="rail">
          {recent.slice(0, 6).map((v) => <VehicleCard key={v.stockNumber} v={v} />)}
        </div>
      </Container>
    </section>
  );
}
