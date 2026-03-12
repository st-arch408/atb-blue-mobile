"use client";

import { useRouter, useParams, useSearchParams } from "next/navigation";
import { Card, Badge, Button } from "@/components/ui";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Shield,
  Calendar,
  Package,
} from "lucide-react";
import { getDefaultBuilds } from "@/lib/builds";
import { calculateTierPricing, formatCurrency } from "@/lib/pricing";
import type { TierKey, BidPerfectReport } from "@/types";
import bidPerfectData from "@/data/bid-perfect-report.json";
import { useState } from "react";

const defaultMarkup = {
  laborPerSquare: 75,
  overheadPercent: 10,
  profitMarginPercent: 15,
  itemMarkups: {},
};

const tierLabels: Record<TierKey, string> = {
  good: "Value Package",
  better: "Standard Package",
  best: "Premium Package",
};

export default function TierDetailPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params.id as string;
  const tier = (searchParams.get("tier") || "better") as TierKey;

  const [showCompare, setShowCompare] = useState(false);

  const builds = getDefaultBuilds();
  const report = bidPerfectData as BidPerfectReport;
  const build = builds[tier];
  const pricing = calculateTierPricing(build, report, defaultMarkup);

  const otherTiers = (["good", "better", "best"] as TierKey[]).filter(
    (t) => t !== tier
  );

  return (
    <div className="pb-24">
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1.5 text-sm text-fg-tertiary min-h-[44px] active:text-fg-primary transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Options
      </button>

      {/* Header */}
      <div className="mb-5">
        <Badge
          color={
            tier === "good" ? "gray" : tier === "better" ? "brand" : "success"
          }
          size="md"
          className="mb-2"
        >
          {tierLabels[tier]}
        </Badge>
        <h1 className="text-xl font-bold font-display text-fg-primary">
          {build.label}
        </h1>
        <p className="text-sm text-fg-tertiary mt-1">
          {build.brand} · {build.warranty.years}-year {build.warranty.type}{" "}
          warranty
        </p>
      </div>

      {/* Price */}
      <Card className="mb-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-fg-tertiary uppercase tracking-wider font-medium">
              All-In Price
            </p>
            <p className="text-3xl font-bold font-display text-fg-primary mt-1">
              {formatCurrency(pricing.totalPrice)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-fg-tertiary">
              {formatCurrency(pricing.pricePerSquare)}/sq
            </p>
            <p className="text-xs text-fg-quaternary">
              {report.totalSquares} squares total
            </p>
          </div>
        </div>
      </Card>

      {/* Materials Included */}
      <Card className="mb-5">
        <div className="flex items-center gap-2 mb-4">
          <Package className="w-5 h-5 text-fg-quaternary" />
          <h2 className="text-base font-semibold font-display text-fg-primary">
            Materials Included
          </h2>
        </div>
        <div className="space-y-3">
          {[
            { label: "Shingles", value: build.shingle.name, brand: build.shingle.brand },
            { label: "Underlayment", value: build.underlayment.name, brand: build.underlayment.brand },
            { label: "Starter Strip", value: build.starterStrip.name, brand: build.starterStrip.brand },
            { label: "Ridge Cap", value: build.ridgeCap.name, brand: build.ridgeCap.brand },
            { label: "Ventilation", value: build.ventilation.name, brand: build.ventilation.brand },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between py-2 border-b border-border-secondary last:border-0"
            >
              <div>
                <p className="text-sm font-medium text-fg-primary">
                  {item.label}
                </p>
                <p className="text-xs text-fg-tertiary">{item.value}</p>
              </div>
              <span className="text-xs text-fg-quaternary">{item.brand}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Features */}
      <Card className="mb-5">
        <h2 className="text-base font-semibold font-display text-fg-primary mb-3">
          What&apos;s Included
        </h2>
        <ul className="space-y-2.5">
          {build.features.map((feature, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-sm text-fg-secondary"
            >
              <Check className="w-4 h-4 text-success-500 shrink-0 mt-0.5" />
              {feature}
            </li>
          ))}
        </ul>
      </Card>

      {/* Warranty & Timeline — stacked 1-col on mobile */}
      <div className="space-y-3 mb-5">
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5 text-brand-600" />
            </div>
            <div>
              <p className="text-xs text-fg-tertiary uppercase tracking-wider font-medium">
                Warranty
              </p>
              <p className="text-lg font-bold font-display text-fg-primary">
                {build.warranty.years} Years
              </p>
              <p className="text-xs text-fg-tertiary">{build.warranty.type}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-brand-600" />
            </div>
            <div>
              <p className="text-xs text-fg-tertiary uppercase tracking-wider font-medium">
                Est. Timeline
              </p>
              <p className="text-lg font-bold font-display text-fg-primary">
                1–2 Days
              </p>
              <p className="text-xs text-fg-tertiary">Weather permitting</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Compare Toggle */}
      <button
        onClick={() => setShowCompare(!showCompare)}
        className="text-sm text-fg-brand-primary font-medium mb-4 min-h-[44px] flex items-center active:opacity-80 transition-opacity"
      >
        {showCompare ? "Hide comparison" : "Compare with other options"}
      </button>

      {showCompare && (
        <Card className="mb-5">
          <div className="space-y-3">
            {otherTiers.map((otherTier) => {
              const otherBuild = builds[otherTier];
              const otherPricing = calculateTierPricing(
                otherBuild,
                report,
                defaultMarkup
              );
              return (
                <button
                  key={otherTier}
                  onClick={() =>
                    router.replace(
                      `/proposal/${id}/detail?tier=${otherTier}`
                    )
                  }
                  className="w-full flex items-center justify-between p-3 rounded-lg border border-border-secondary min-h-[48px] active:bg-bg-secondary transition-colors text-left"
                >
                  <div>
                    <p className="text-sm font-medium text-fg-primary">
                      {tierLabels[otherTier]}
                    </p>
                    <p className="text-xs text-fg-tertiary">
                      {otherBuild.brand} · {otherBuild.warranty.years}-yr
                      warranty
                    </p>
                  </div>
                  <p className="text-lg font-bold font-display text-fg-primary">
                    {formatCurrency(otherPricing.totalPrice)}
                  </p>
                </button>
              );
            })}
          </div>
        </Card>
      )}

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-bg-primary border-t border-border-secondary px-4 py-3 pb-[calc(12px+env(safe-area-inset-bottom))] z-30">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          rightIcon={<ArrowRight className="w-5 h-5" />}
          onClick={() => router.push(`/proposal/${id}/sign?tier=${tier}`)}
        >
          Proceed to Sign
        </Button>
      </div>
    </div>
  );
}
