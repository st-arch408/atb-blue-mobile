import type { Build, Material, TierKey } from "@/types";
import materialsData from "@/data/materials.json";
import buildsData from "@/data/builds.json";

type MaterialsJson = typeof materialsData;

function findMaterial(id: string): Material {
  const allMaterials = [
    ...materialsData.shingles,
    ...materialsData.underlayment,
    ...materialsData.starterStrip,
    ...materialsData.ridgeCap,
    ...materialsData.ventilation,
  ] as Material[];

  return allMaterials.find((m) => m.id === id) || allMaterials[0];
}

export function getDefaultBuilds(): {
  good: Build;
  better: Build;
  best: Build;
} {
  const tiers: TierKey[] = ["good", "better", "best"];
  const result: Record<string, Build> = {};

  for (const tier of tiers) {
    const config = buildsData[tier];
    result[tier] = {
      tier,
      label: config.label,
      shingle: findMaterial(config.shingleId),
      shingleColor: config.shingleColor,
      underlayment: findMaterial(config.underlaymentId),
      starterStrip: findMaterial(config.starterStripId),
      ridgeCap: findMaterial(config.ridgeCapId),
      ventilation: findMaterial(config.ventilationId),
      warranty: config.warranty,
      brand: config.brand,
      features: config.features,
    };
  }

  return result as { good: Build; better: Build; best: Build };
}

export function getShingleOptions(): Material[] {
  return materialsData.shingles as Material[];
}

export function getUnderlaymentOptions(): Material[] {
  return materialsData.underlayment as Material[];
}

export function getRidgeCapOptions(): Material[] {
  return materialsData.ridgeCap as Material[];
}
