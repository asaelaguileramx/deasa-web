import { describe, it, expect } from "vitest";
import { MockInventoryProvider } from "@/lib/inventory/mock-provider";

describe("MockInventoryProvider", () => {
  const p = new MockInventoryProvider();
  it("returns all vehicles", async () => {
    const all = await p.getAll();
    expect(all.length).toBeGreaterThan(5);
  });
  it("finds a vehicle by stock (case-insensitive)", async () => {
    const v = await p.getByStock("d2418");
    expect(v?.make).toBe("Toyota");
  });
  it("returns null for unknown stock", async () => {
    expect(await p.getByStock("NOPE")).toBeNull();
  });
  it("filters by make and sorts by price asc", async () => {
    const res = await p.query({ make: "Toyota", sort: "price_asc" });
    expect(res.every((v) => v.make === "Toyota")).toBe(true);
    for (let i = 1; i < res.length; i++) {
      expect((res[i].salePrice ?? res[i].price)).toBeGreaterThanOrEqual(res[i - 1].salePrice ?? res[i - 1].price);
    }
  });
  it("respects maxPrice and maxMileage", async () => {
    const res = await p.query({ maxPrice: 20000, maxMileage: 60000 });
    expect(res.every((v) => (v.salePrice ?? v.price) <= 20000 && v.mileage <= 60000)).toBe(true);
  });
  it("builds facets", async () => {
    const f = await p.facets();
    expect(f.makes).toContain("Toyota");
    expect(f.bodyStyles.length).toBeGreaterThan(1);
    expect(f.priceMax).toBeGreaterThan(0);
  });
});
