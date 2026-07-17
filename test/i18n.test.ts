import { describe, it, expect } from "vitest";
import { translate } from "@/lib/i18n";

describe("i18n resolver", () => {
  it("returns Spanish when present", () => {
    expect(translate("es", "nav.inventory")).toBe("Inventario");
  });
  it("falls back to English for untranslated keys", () => {
    // A key present in en but not overridden in es partial:
    expect(translate("es", "vdp.overview")).toBe(translate("en", "vdp.overview"));
  });
  it("returns English for English locale", () => {
    expect(translate("en", "cta.applySecurely")).toBe("Apply Securely");
  });
});
