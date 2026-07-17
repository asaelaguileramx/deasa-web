import type { InventoryProvider, InventoryQuery, Vehicle } from "./types";
import { MOCK_VEHICLES } from "./mock-data";

/** Staging provider. Implements the same interface the real feed provider will. */
export class MockInventoryProvider implements InventoryProvider {
  readonly name = "mock";
  private data: Vehicle[];
  constructor(data: Vehicle[] = MOCK_VEHICLES) {
    this.data = data;
  }

  async getAll(): Promise<Vehicle[]> {
    return [...this.data];
  }

  async getByStock(stock: string): Promise<Vehicle | null> {
    return this.data.find((v) => v.stockNumber.toLowerCase() === stock.toLowerCase()) ?? null;
  }

  async query(q: InventoryQuery): Promise<Vehicle[]> {
    let out = [...this.data];
    if (q.search) {
      const s = q.search.toLowerCase();
      out = out.filter((v) =>
        [v.year, v.make, v.model, v.trim, v.bodyStyle].join(" ").toLowerCase().includes(s)
      );
    }
    if (q.make) out = out.filter((v) => v.make === q.make);
    if (q.model) out = out.filter((v) => v.model === q.model);
    if (q.bodyStyle) out = out.filter((v) => v.bodyStyle === q.bodyStyle);
    if (q.minPrice != null) out = out.filter((v) => (v.salePrice ?? v.price) >= q.minPrice!);
    if (q.maxPrice != null) out = out.filter((v) => (v.salePrice ?? v.price) <= q.maxPrice!);
    if (q.maxMileage != null) out = out.filter((v) => v.mileage <= q.maxMileage!);
    switch (q.sort) {
      case "price_asc": out.sort((a, b) => (a.salePrice ?? a.price) - (b.salePrice ?? b.price)); break;
      case "price_desc": out.sort((a, b) => (b.salePrice ?? b.price) - (a.salePrice ?? a.price)); break;
      case "miles_asc": out.sort((a, b) => a.mileage - b.mileage); break;
      case "year_desc": out.sort((a, b) => b.year - a.year); break;
      case "newest": default: break;
    }
    return out;
  }

  async facets() {
    const makes = [...new Set(this.data.map((v) => v.make))].sort();
    const models = [...new Set(this.data.map((v) => v.model))].sort();
    const bodyStyles = [...new Set(this.data.map((v) => v.bodyStyle))].sort();
    const priceMax = Math.max(...this.data.map((v) => v.salePrice ?? v.price));
    const mileageMax = Math.max(...this.data.map((v) => v.mileage));
    return { makes, models, bodyStyles, priceMax, mileageMax };
  }
}
