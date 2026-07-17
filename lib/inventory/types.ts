/**
 * The website depends ONLY on these types — never on any specific data source.
 * When the official DealerCenter feed lands, we implement InventoryProvider once
 * and swap it in lib/inventory/index.ts. No page or component changes.
 */
export type BodyStyle = "SUV" | "Sedan" | "Truck" | "Hatchback" | "Van" | "Coupe" | "Hybrid" | "Electric";

export interface VehiclePhoto {
  /** Real photo URL when available; otherwise the UI renders a branded placeholder. */
  url?: string;
  alt: string;
}

export interface Vehicle {
  stockNumber: string;          // used as the clean URL slug: /inventory/{stock}
  vin?: string;
  year: number;
  make: string;
  model: string;
  trim?: string;
  bodyStyle: BodyStyle;
  exteriorColor?: string;
  interiorColor?: string;
  mileage: number;
  price: number;
  salePrice?: number;
  transmission?: string;
  drivetrain?: string;
  engine?: string;
  fuelType?: string;
  mpg?: string;
  description?: string;
  features: string[];
  photos: VehiclePhoto[];
  historyReportUrl?: string;    // placeholder until real CARFAX/AutoCheck link
  warranty?: string;
  sourceUrl?: string;           // original DealerCenter listing, when relevant
}

export interface InventoryQuery {
  search?: string;
  make?: string;
  model?: string;
  bodyStyle?: string;
  minPrice?: number;
  maxPrice?: number;
  maxMileage?: number;
  sort?: "price_asc" | "price_desc" | "miles_asc" | "year_desc" | "newest";
}

export interface InventoryProvider {
  readonly name: string;
  getAll(): Promise<Vehicle[]>;
  getByStock(stock: string): Promise<Vehicle | null>;
  query(q: InventoryQuery): Promise<Vehicle[]>;
  facets(): Promise<{ makes: string[]; models: string[]; bodyStyles: string[]; priceMax: number; mileageMax: number }>;
}
