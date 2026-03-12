"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Badge, Tabs, Select } from "@/components/ui";
import { useProposal } from "@/context/ProposalContext";
import { getDefaultBuilds, getShingleOptions } from "@/lib/builds";
import { calculateTierPricing, formatCurrency } from "@/lib/pricing";
import { ArrowRight, Check, Shield, ChevronUp, ChevronDown } from "lucide-react";
import type { TierKey, BidPerfectReport } from "@/types";
import bidPerfectData from "@/data/bid-perfect-report.json";

const tierColors: Record<TierKey, "gray" | "brand" | "success"> = {
  good: "gray",
  better: "brand",
  best: "success",
};

export default function ProposalBuilderPage() {
  const router = useRouter();
  const { state, dispatch } = useProposal();
  const [activeTier, setActiveTier] = useState<string>("better");
  const [pricingExpanded, setPricingExpanded] = useState(false);

  useEffect(() => {
    if (!state.builds) {
      const defaults = getDefaultBuilds();
      dispatch({ type: "SET_BUILDS", payload: defaults });
    }
    if (!state.report) {
      dispatch({
        type: "SET_REPORT",
        payload: bidPerfectData as BidPerfectReport,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const builds = state.builds;
  const report = state.report || (bidPerfectData as BidPerfectReport);
  const shingleOptions = getShingleOptions();

  if (!builds) return null;

  const tierTabs = [
    { id: "good", label: "Good" },
    { id: "better", label: "Better" },
    { id: "best", label: "Best" },
  ];

  const currentBuild = builds[activeTier as TierKey];
  const pricing = calculateTierPricing(currentBuild, report, state.markup);

  function handleShingleChange(shingleId: string) {
    const material = shingleOptions.find((s) => s.id === shingleId);
    if (material) {
      dispatch({
        type: "UPDATE_BUILD",
        payload: {
          tier: activeTier as TierKey,
          build: { shingle: material, brand: material.brand },
        },
      });
    }
  }

  return (
    <div className="pb-48">
      {/* Measurement Banner */}
      <div className="mx-4 mt-4 mb-4 rounded-xl border border-success-200 bg-gradient-to-br from-success-50 to-[#E8FDF0] p-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-success-100 flex items-center justify-center shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-success-600">
              <path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <p className="text-[14px] font-bold text-success-800">Measurement Report Ready</p>
            <p className="text-[12px] text-success-700">{report.address || "Property"}</p>
          </div>
        </div>
        <div className="flex gap-4 ml-13">
          <div className="text-center">
            <p className="text-lg font-extrabold text-success-800 tracking-tight">{report.totalSquares}</p>
            <p className="text-[10px] text-success-700 font-medium">Squares</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-extrabold text-success-800 tracking-tight">{report.pitch}</p>
            <p className="text-[10px] text-success-700 font-medium">Pitch</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-extrabold text-success-800 tracking-tight">{report.facetCount}</p>
            <p className="text-[10px] text-success-700 font-medium">Facets</p>
          </div>
        </div>
      </div>

      {/* Tier Tabs */}
      <div className="px-4 mb-4">
        <Tabs
          tabs={tierTabs}
          activeTab={activeTier}
          onTabChange={setActiveTier}
          variant="pill"
        />
      </div>

      {/* Config Card */}
      <div className="px-4 space-y-4">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold font-display text-fg-primary">
                {currentBuild.label}
              </h2>
              <p className="text-sm text-fg-tertiary">
                {currentBuild.brand} &middot;{" "}
                {currentBuild.warranty.years}-year{" "}
                {currentBuild.warranty.type}
              </p>
            </div>
            <Badge color={tierColors[activeTier as TierKey]} size="md">
              {activeTier.charAt(0).toUpperCase() + activeTier.slice(1)}
            </Badge>
          </div>

          {/* Shingle Selection */}
          <div className="space-y-4">
            <Select
              label="Shingle Product"
              options={shingleOptions.map((s) => ({
                value: s.id,
                label: s.name,
                description: `${s.brand} — ${formatCurrency(s.unitCost)}/bundle`,
              }))}
              value={currentBuild.shingle.id}
              onChange={handleShingleChange}
            />

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium text-fg-secondary block mb-1.5">
                  Shingle Color
                </label>
                <p className="text-sm text-fg-primary bg-bg-secondary px-3 py-2.5 rounded-lg border border-border-secondary">
                  {currentBuild.shingleColor}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-fg-secondary block mb-1.5">
                  Warranty
                </label>
                <p className="text-sm text-fg-primary bg-bg-secondary px-3 py-2.5 rounded-lg border border-border-secondary">
                  {currentBuild.warranty.years}-yr{" "}
                  {currentBuild.warranty.type}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Materials Summary */}
        <Card>
          <h3 className="text-[15px] font-semibold text-fg-primary mb-3">
            Materials Included
          </h3>
          <div className="space-y-0">
            {[
              {
                label: "Shingles",
                value: currentBuild.shingle.name,
                cost: currentBuild.shingle.unitCost,
                unit: currentBuild.shingle.unit,
              },
              {
                label: "Underlayment",
                value: currentBuild.underlayment.name,
                cost: currentBuild.underlayment.unitCost,
                unit: currentBuild.underlayment.unit,
              },
              {
                label: "Starter Strip",
                value: currentBuild.starterStrip.name,
                cost: currentBuild.starterStrip.unitCost,
                unit: currentBuild.starterStrip.unit,
              },
              {
                label: "Ridge Cap",
                value: currentBuild.ridgeCap.name,
                cost: currentBuild.ridgeCap.unitCost,
                unit: currentBuild.ridgeCap.unit,
              },
              {
                label: "Ventilation",
                value: currentBuild.ventilation.name,
                cost: currentBuild.ventilation.unitCost,
                unit: currentBuild.ventilation.unit,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-2.5 border-b border-border-tertiary last:border-0"
              >
                <div>
                  <p className="text-[13px] font-medium text-fg-primary">
                    {item.label}
                  </p>
                  <p className="text-[11px] text-fg-quaternary">{item.value}</p>
                </div>
                <p className="text-[13px] font-semibold text-fg-primary tabular-nums">
                  {formatCurrency(item.cost)}/{item.unit}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Features */}
        <Card>
          <h3 className="text-[15px] font-semibold text-fg-primary mb-3">
            Homeowner-Facing Features
          </h3>
          <ul className="space-y-2">
            {currentBuild.features.map((feature, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-fg-secondary"
              >
                <Check className="w-4 h-4 text-success-500 shrink-0 mt-0.5" />
                {feature}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Collapsible Pricing Bottom Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-bg-primary border-t border-border-secondary shadow-lg">
        {/* Expanded pricing breakdown */}
        {pricingExpanded && (
          <div className="px-4 pt-4 pb-2 border-b border-border-tertiary">
            <div className="space-y-0 text-[13px]">
              <div className="flex justify-between py-1.5">
                <span className="text-fg-tertiary">Materials (wholesale)</span>
                <span className="text-fg-primary font-medium tabular-nums">
                  {formatCurrency(pricing.materialsCost)}
                </span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-fg-tertiary">Labor ({report.totalSquares} sq)</span>
                <span className="text-fg-primary font-medium tabular-nums">
                  {formatCurrency(pricing.laborCost)}
                </span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-fg-tertiary">Overhead</span>
                <span className="text-fg-primary font-medium tabular-nums">
                  {formatCurrency(pricing.overhead)}
                </span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-success-600 font-semibold">Profit</span>
                <span className="text-success-600 font-semibold tabular-nums">
                  {formatCurrency(pricing.profit)}
                </span>
              </div>
              <div className="border-t border-border-secondary pt-2 mt-1">
                <div className="flex justify-between">
                  <span className="text-[14px] font-bold text-fg-primary">
                    Homeowner Price
                  </span>
                  <span className="text-[14px] font-bold text-fg-primary tabular-nums">
                    {formatCurrency(pricing.totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-fg-quaternary text-xs">Price per square</span>
                  <span className="text-fg-tertiary tabular-nums text-xs">
                    {formatCurrency(pricing.pricePerSquare)}/sq
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Collapsed summary bar */}
        <button
          onClick={() => setPricingExpanded(!pricingExpanded)}
          className="w-full flex items-center justify-between px-4 py-3 active:bg-bg-secondary transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold font-display text-fg-primary tabular-nums">
              {formatCurrency(pricing.totalPrice)}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-success-600 bg-success-50 px-2 py-0.5 rounded-full">
              <Shield className="w-3 h-3" />
              {pricing.grossMarginPercent}%
            </span>
          </div>
          {pricingExpanded ? (
            <ChevronDown className="w-5 h-5 text-fg-quaternary" />
          ) : (
            <ChevronUp className="w-5 h-5 text-fg-quaternary" />
          )}
        </button>

        {/* Sticky CTA */}
        <div className="px-4 pb-[calc(16px+env(safe-area-inset-bottom,0px))]">
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            rightIcon={<ArrowRight className="w-5 h-5" />}
            onClick={() => router.push("/new-proposal/pricing")}
          >
            Continue to Pricing
          </Button>
        </div>
      </div>
    </div>
  );
}
