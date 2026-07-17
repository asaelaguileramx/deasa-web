import type { Vehicle } from "./types";

/**
 * MOCK inventory for staging only. Clearly not real availability.
 * Photos intentionally omit URLs so the UI renders branded placeholders (no broken images).
 * Replace this entire file when the official DealerCenter feed is connected.
 */
export const MOCK_VEHICLES: Vehicle[] = [
  {
    stockNumber: "D2418", vin: "2T3W1RFV5MW1XXXXX", year: 2021, make: "Toyota", model: "RAV4", trim: "XLE",
    bodyStyle: "SUV", exteriorColor: "Silver Sky", interiorColor: "Black", mileage: 38412, price: 27980,
    transmission: "8-Speed Automatic", drivetrain: "AWD", engine: "2.5L I4", fuelType: "Gasoline", mpg: "27/34",
    description: "One-owner 2021 Toyota RAV4 XLE with all-wheel drive, Toyota Safety Sense, and a clean history. Inspected and priced upfront.",
    features: ["Apple CarPlay & Android Auto", "Adaptive cruise control", "Lane-keep assist", "Blind-spot monitoring", "Backup camera", "Dual-zone climate", "Keyless entry & push start", "Heated front seats"],
    photos: [{ alt: "2021 Toyota RAV4 XLE front three-quarter" }, { alt: "Profile" }, { alt: "Rear" }, { alt: "Interior" }, { alt: "Wheels" }],
    warranty: "Extended coverage available", historyReportUrl: "#",
  },
  {
    stockNumber: "D2402", vin: "19XFC2F59KE0XXXXX", year: 2019, make: "Honda", model: "CR-V", trim: "EX",
    bodyStyle: "SUV", exteriorColor: "Modern Steel", interiorColor: "Gray", mileage: 41250, price: 22995, salePrice: 21500,
    transmission: "CVT", drivetrain: "AWD", engine: "1.5L Turbo I4", fuelType: "Gasoline", mpg: "28/34",
    description: "Well-maintained CR-V EX with Honda Sensing and no reported accidents.",
    features: ["Honda Sensing", "Sunroof", "Apple CarPlay", "Heated seats", "Blind-spot camera"],
    photos: [{ alt: "2019 Honda CR-V EX" }, { alt: "Interior" }, { alt: "Rear" }],
    historyReportUrl: "#",
  },
  {
    stockNumber: "D2395", vin: "4T1B11HK5KU0XXXXX", year: 2020, make: "Toyota", model: "Camry", trim: "SE",
    bodyStyle: "Sedan", exteriorColor: "Midnight Black", interiorColor: "Black", mileage: 44980, price: 21450,
    transmission: "8-Speed Automatic", drivetrain: "FWD", engine: "2.5L I4", fuelType: "Gasoline", mpg: "28/39",
    description: "Sporty Camry SE with a clean title and great fuel economy.",
    features: ["Apple CarPlay", "Adaptive cruise", "Lane departure alert", "Dual-zone climate"],
    photos: [{ alt: "2020 Toyota Camry SE" }, { alt: "Interior" }],
    historyReportUrl: "#",
  },
  {
    stockNumber: "D2380", vin: "3CZRU6H59JG7XXXXX", year: 2022, make: "Mazda", model: "CX-5", trim: "Touring",
    bodyStyle: "SUV", exteriorColor: "Soul Red", interiorColor: "Black", mileage: 29310, price: 28600,
    transmission: "6-Speed Automatic", drivetrain: "AWD", engine: "2.5L I4", fuelType: "Gasoline", mpg: "24/30",
    description: "Striking CX-5 Touring with premium feel and low miles.",
    features: ["Bose audio", "Sunroof", "Heated seats", "Blind-spot monitoring", "Apple CarPlay"],
    photos: [{ alt: "2022 Mazda CX-5 Touring" }, { alt: "Interior" }, { alt: "Rear" }],
    historyReportUrl: "#",
  },
  {
    stockNumber: "D2361", vin: "1FTEW1EP7JF0XXXXX", year: 2019, make: "Ford", model: "F-150", trim: "XLT",
    bodyStyle: "Truck", exteriorColor: "Oxford White", interiorColor: "Gray", mileage: 62100, price: 29995,
    transmission: "10-Speed Automatic", drivetrain: "4WD", engine: "2.7L EcoBoost V6", fuelType: "Gasoline", mpg: "19/24",
    description: "Capable F-150 XLT SuperCrew with 4WD and tow package.",
    features: ["Tow package", "Backup camera", "Bluetooth", "Bed liner"],
    photos: [{ alt: "2019 Ford F-150 XLT" }, { alt: "Bed" }],
    historyReportUrl: "#",
  },
  {
    stockNumber: "D2350", vin: "5YJ3E1EA7KF3XXXXX", year: 2021, make: "Tesla", model: "Model 3", trim: "Standard Range Plus",
    bodyStyle: "Electric", exteriorColor: "Pearl White", interiorColor: "Black", mileage: 33500, price: 26980,
    transmission: "Single-Speed", drivetrain: "RWD", engine: "Electric", fuelType: "Electric", mpg: "138 MPGe",
    description: "Efficient Model 3 with Autopilot and a clean history. Great first EV.",
    features: ["Autopilot", "Glass roof", "Premium audio", "Over-the-air updates"],
    photos: [{ alt: "2021 Tesla Model 3" }, { alt: "Interior" }],
    historyReportUrl: "#",
  },
  {
    stockNumber: "D2344", vin: "JTDEPMAE7MJ1XXXXX", year: 2021, make: "Toyota", model: "Corolla", trim: "LE Hybrid",
    bodyStyle: "Hybrid", exteriorColor: "Celestite", interiorColor: "Black", mileage: 36700, price: 23480,
    transmission: "CVT", drivetrain: "FWD", engine: "1.8L Hybrid", fuelType: "Hybrid", mpg: "53/52",
    description: "Ultra-efficient Corolla Hybrid — outstanding gas mileage and reliability.",
    features: ["50+ MPG", "Apple CarPlay", "Adaptive cruise", "Lane assist"],
    photos: [{ alt: "2021 Toyota Corolla Hybrid" }, { alt: "Interior" }],
    historyReportUrl: "#",
  },
  {
    stockNumber: "D2331", vin: "KM8J3CA46KU0XXXXX", year: 2019, make: "Hyundai", model: "Tucson", trim: "SEL",
    bodyStyle: "SUV", exteriorColor: "Gray", interiorColor: "Black", mileage: 51200, price: 18980,
    transmission: "6-Speed Automatic", drivetrain: "AWD", engine: "2.4L I4", fuelType: "Gasoline", mpg: "21/26",
    description: "Value-packed Tucson SEL with AWD and remaining factory powertrain coverage.",
    features: ["Blind-spot monitoring", "Apple CarPlay", "Heated seats", "Backup camera"],
    photos: [{ alt: "2019 Hyundai Tucson SEL" }, { alt: "Interior" }],
    historyReportUrl: "#",
  },
  {
    stockNumber: "D2318", vin: "3VWC57BU7KM0XXXXX", year: 2020, make: "Volkswagen", model: "Jetta", trim: "S",
    bodyStyle: "Sedan", exteriorColor: "Pure White", interiorColor: "Black", mileage: 39900, price: 17495,
    transmission: "8-Speed Automatic", drivetrain: "FWD", engine: "1.4L Turbo I4", fuelType: "Gasoline", mpg: "30/40",
    description: "Efficient, roomy Jetta S — a great first car with excellent highway mileage.",
    features: ["Apple CarPlay", "Backup camera", "Bluetooth", "Automatic emergency braking"],
    photos: [{ alt: "2020 Volkswagen Jetta S" }, { alt: "Interior" }],
    historyReportUrl: "#",
  },
  {
    stockNumber: "D2299", vin: "1GNSKBKC7JR2XXXXX", year: 2018, make: "Chevrolet", model: "Tahoe", trim: "LT",
    bodyStyle: "SUV", exteriorColor: "Black", interiorColor: "Jet Black", mileage: 78400, price: 31980,
    transmission: "6-Speed Automatic", drivetrain: "4WD", engine: "5.3L V8", fuelType: "Gasoline", mpg: "15/22",
    description: "Three-row Tahoe LT with room for the whole family and strong towing.",
    features: ["Third-row seating", "Tow package", "Rear entertainment", "Heated seats"],
    photos: [{ alt: "2018 Chevrolet Tahoe LT" }, { alt: "Third row" }],
    historyReportUrl: "#",
  },
];
