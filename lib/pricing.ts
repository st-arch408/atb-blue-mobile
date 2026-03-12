import type {
  BidPerfectReport,
  Build,
  MarkupConfig,
  Material,
  TierPricing,
} from "@/types";

/**
 * Calculate how many units of a material are needed for the roof.
 */
export function calculateQuantity(
  material: Material,
  report: BidPerfectReport,
  wasteFactor: number = 0.15
): number {
  const totalArea = report.totalSquares * 100; // convert squares to sq ft
  const adjustedArea = totalArea * report.pitchMultiplier;
  const withWaste = adjustedArea * (1 + wasteFactor);
  const units = Math.ceil(withWaste / material.coveragePer);
  return units;
}

/**
 * Calculate the materials cost for a build tier.
 */
export function calculateMaterialsCost(
  build: Build,
  report: BidPerfectReport
): number {
  const materials: { material: Material; quantity: number }[] = [
    {
      material: build.shingle,
      quantity: calculateQuantity(build.shingle, report),
    },
    {
      material: build.underlayment,
      quantity: calculateQuantity(build.underlayment, report, 0.1),
    },
    {
      material: build.starterStrip,
      quantity: Math.ceil((report.totalSquares * 100 * 0.15) / build.starterStrip.coveragePer),
    },
    {
      material: build.ridgeCap,
      quantity: Math.ceil((report.totalSquares * 10) / build.ridgeCap.coveragePer),
    },
    {
      material: build.ventilation,
      quantity: Math.ceil(report.totalSquares / 3),
    },
  ];

  return materials.reduce(
    (total, { material, quantity }) => total + material.unitCost * quantity,
    0
  );
}

/**
 * Calculate full tier pricing including markup, labor, and profit.
 */
export function calculateTierPricing(
  build: Build,
  report: BidPerfectReport,
  markup: MarkupConfig
): TierPricing {
  const materialsCost = calculateMaterialsCost(build, report);

  // Item-level markup on materials
  const materialsMarkup = materialsCost * (markup.overheadPercent / 100);

  // Labor cost based on total squares
  const laborCost = report.totalSquares * markup.laborPerSquare;

  // Subtotal before profit
  const subtotal = materialsCost + materialsMarkup + laborCost;

  // Overhead
  const overhead = subtotal * (markup.overheadPercent / 100);

  // Profit margin
  const profit = (subtotal + overhead) * (markup.profitMarginPercent / 100);

  // Total homeowner price
  const totalPrice = Math.round(subtotal + overhead + profit);

  // Contractor cost (what it actually costs them)
  const totalContractorCost = materialsCost + laborCost;

  // Gross margin
  const grossMarginPercent =
    totalPrice > 0
      ? Math.round(((totalPrice - totalContractorCost) / totalPrice) * 100)
      : 0;

  return {
    build,
    materialsCost: Math.round(materialsCost),
    materialsMarkup: Math.round(materialsMarkup),
    laborCost: Math.round(laborCost),
    overhead: Math.round(overhead),
    profit: Math.round(profit),
    totalContractorCost: Math.round(totalContractorCost),
    totalPrice,
    pricePerSquare: Math.round(totalPrice / report.totalSquares),
    grossMarginPercent,
  };
}

/**
 * Format currency for display.
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format currency with cents.
 */
export function formatCurrencyPrecise(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
