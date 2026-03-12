"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, Badge } from "@/components/ui";
import { useProposal } from "@/context/ProposalContext";
import { getDefaultBuilds } from "@/lib/builds";
import { calculateTierPricing, formatCurrency } from "@/lib/pricing";
import {
  ArrowRight,
  ArrowLeft,
  Shield,
  AlertTriangle,
  TrendingUp,
  DollarSign,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import type { TierKey, BidPerfectReport } from "@/types";
import bidPerfectData from "@/data/bid-perfect-report.json";

const tierConfig: Record<
  TierKey,
  { label: string; color: "gray" | "brand" | "success" }
> = {
  good: { label: "Good", color: "gray" },
  better: { label: "Better", color: "brand" },
  best: { label: "Best", color: "success" },
};

function MarginIndicator({ percent }: { percent: number }) {
  if (percent >= 35) {
    return (
      <div className="flex items-center gap-1.5">
        <Shield className="w-4 h-4 text-success-500" />
        <span className="text-xs font-medium text-success-700">
          Healthy ({percent}%)
        </span>
      </div>
    );
  }
  if (percent >= 25) {
    return (
      <div className="flex items-center gap-1.5">
        <TrendingUp className="w-4 h-4 text-warning-500" />
        <span className="text-xs font-medium text-warning-700">
          Moderate ({percent}%)
        </span>
      </div>
    );
  }
  return (
    <div className="flex items-center gap-1.5">
      <AlertTriangle className="w-4 h-4 text-error-500" />
      <span className="text-xs font-medium text-error-700">
        Low ({percent}%)
      </span>
    </div>
  );
}

export default function PricingPage() {
  const router = useRouter();
  const { state, dispatch } = useProposal();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [markupExpanded, setMarkupExpanded] = useState(false);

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
  const markup = state.markup;

  if (!builds) return null;

  const tiers: TierKey[] = ["good", "better", "best"];
  const tierPricing = tiers.map((tier) =>
    calculateTierPricing(builds[tier], report, markup)
  );

  function handleMarkupChange(field: string, value: string) {
    const numValue = parseFloat(value) || 0;
    dispatch({
      type: "SET_MARKUP",
      payload: { [field]: numValue },
    });
  }

  return (
    <div className="pb-28">
      {/* Collapsible Markup Settings */}
      <div className="px-4 pt-4 mb-4">
        <Card>
          <button
            onClick={() => setMarkupExpanded(!markupExpanded)}
            className="w-full flex items-center justify-between"
          >
            <div>
              <h2 className="text-base font-semibold font-display text-fg-primary text-left">
                Markup Settings
              </h2>
              {!markupExpanded && (
                <p className="text-xs text-fg-tertiary mt-0.5">
                  Labor ${markup.laborPerSquare}/sq &middot; OH {markup.overheadPercent}% &middot; Profit {markup.profitMarginPercent}%
                </p>
              )}
            </div>
            {markupExpanded ? (
              <ChevronUp className="w-5 h-5 text-fg-quaternary shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-fg-quaternary shrink-0" />
            )}
          </button>

          {markupExpanded && (
            <div className="mt-4 space-y-4">
              <div>
                <label className="text-sm font-medium text-fg-secondary block mb-1.5">
                  Labor Rate (per square)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-quaternary" />
                  <input
                    type="number"
                    inputMode="decimal"
                    value={markup.laborPerSquare}
                    onChange={(e) =>
                      handleMarkupChange("laborPerSquare", e.target.value)
                    }
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
                  />
                </div>
                <p className="text-xs text-fg-quaternary mt-1">
                  Avg. in Denver metro: $65–$95/sq
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-fg-secondary block mb-1.5">
                  Overhead (%)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    inputMode="decimal"
                    value={markup.overheadPercent}
                    onChange={(e) =>
                      handleMarkupChange("overheadPercent", e.target.value)
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-fg-quaternary">
                    %
                  </span>
                </div>
                <p className="text-xs text-fg-quaternary mt-1">
                  Insurance, truck, tools, office
                </p>
              </div>

              <div>
                <label className="text-sm font-medium text-fg-secondary block mb-1.5">
                  Profit Margin (%)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    inputMode="decimal"
                    value={markup.profitMarginPercent}
                    onChange={(e) =>
                      handleMarkupChange("profitMarginPercent", e.target.value)
                    }
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-fg-quaternary">
                    %
                  </span>
                </div>
                <p className="text-xs text-fg-quaternary mt-1">
                  Industry standard: 10–20%
                </p>
              </div>

              {/* Advanced Markup */}
              <button
                onClick={(e) => { e.stopPropagation(); setShowAdvanced(!showAdvanced); }}
                className="flex items-center gap-1.5 text-sm text-fg-brand-primary font-medium mt-2 active:opacity-80 transition-opacity"
              >
                {showAdvanced ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
                Item-Level Markup
              </button>

              {showAdvanced && (
                <div className="space-y-3 pt-3 border-t border-border-secondary">
                  <p className="text-xs text-fg-tertiary">
                    Override markup for specific material categories.
                  </p>
                  {[
                    { key: "shingles", label: "Shingles" },
                    { key: "underlayment", label: "Underlayment" },
                    { key: "starter_strip", label: "Starter Strip" },
                    { key: "ridge_cap", label: "Ridge Cap" },
                    { key: "ventilation", label: "Ventilation" },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between"
                    >
                      <span className="text-sm text-fg-secondary">
                        {item.label}
                      </span>
                      <div className="relative w-20">
                        <input
                          type="number"
                          inputMode="decimal"
                          placeholder="—"
                          value={markup.itemMarkups[item.key] ?? ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            const updated = { ...markup.itemMarkups };
                            if (val) {
                              updated[item.key] = parseFloat(val);
                            } else {
                              delete updated[item.key];
                            }
                            dispatch({
                              type: "SET_MARKUP",
                              payload: { itemMarkups: updated },
                            });
                          }}
                          className="w-full px-2.5 py-1.5 rounded-md border border-border-secondary bg-bg-primary text-fg-primary text-sm text-right focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
                        />
                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-fg-quaternary">
                          %
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Property Details (merged into markup card) */}
              <div className="pt-3 border-t border-border-secondary">
                <h3 className="text-sm font-semibold text-fg-primary mb-2">
                  Property Details
                </h3>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-fg-tertiary">Total Squares</span>
                    <span className="text-fg-primary font-medium">{report.totalSquares}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-fg-tertiary">Pitch</span>
                    <span className="text-fg-primary font-medium">{report.pitch}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-fg-tertiary">Complexity</span>
                    <span className="text-fg-primary font-medium capitalize">{report.complexity}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Tier Pricing Cards */}
      <div className="px-4 space-y-4">
        {tiers.map((tier, index) => {
          const pricing = tierPricing[index];
          const config = tierConfig[tier];

          return (
            <Card
              key={tier}
              className={
                tier === "better" ? "ring-2 ring-brand-500 ring-offset-2" : ""
              }
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Badge color={config.color} size="md">
                    {config.label}
                  </Badge>
                  <h3 className="text-base font-semibold font-display text-fg-primary">
                    {builds[tier].label}
                  </h3>
                </div>
                <MarginIndicator percent={pricing.grossMarginPercent} />
              </div>

              {/* Pricing Breakdown - single column */}
              <div className="space-y-2 text-sm mb-3">
                <div className="flex justify-between">
                  <span className="text-fg-tertiary">Materials Cost</span>
                  <span className="text-fg-primary tabular-nums">
                    {formatCurrency(pricing.materialsCost)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-fg-tertiary">Materials Markup</span>
                  <span className="text-fg-primary tabular-nums">
                    {formatCurrency(pricing.materialsMarkup)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-fg-tertiary">
                    Labor ({report.totalSquares} sq &times; ${markup.laborPerSquare})
                  </span>
                  <span className="text-fg-primary tabular-nums">
                    {formatCurrency(pricing.laborCost)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-fg-tertiary">
                    Overhead ({markup.overheadPercent}%)
                  </span>
                  <span className="text-fg-primary tabular-nums">
                    {formatCurrency(pricing.overhead)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-fg-tertiary">
                    Profit ({markup.profitMarginPercent}%)
                  </span>
                  <span className="text-fg-primary tabular-nums">
                    {formatCurrency(pricing.profit)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-fg-tertiary">Your Cost</span>
                  <span className="text-fg-primary tabular-nums">
                    {formatCurrency(pricing.totalContractorCost)}
                  </span>
                </div>
              </div>

              {/* Totals Bar */}
              <div className="bg-bg-secondary rounded-lg p-3 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-fg-tertiary uppercase tracking-wider font-medium">
                    Homeowner Price
                  </p>
                  <p className="text-xl font-bold font-display text-fg-primary tabular-nums">
                    {formatCurrency(pricing.totalPrice)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-fg-tertiary">Per Square</p>
                  <p className="text-base font-semibold text-fg-secondary tabular-nums">
                    {formatCurrency(pricing.pricePerSquare)}/sq
                  </p>
                </div>
              </div>
            </Card>
          );
        })}

        {/* Comparison Table */}
        <Card>
          <h3 className="text-[15px] font-semibold text-fg-primary mb-3">
            Tier Comparison
          </h3>
          <div className="overflow-x-auto -mx-1">
            <table className="w-full text-sm min-w-[320px]">
              <thead>
                <tr className="border-b border-border-secondary">
                  <th className="text-left py-2 text-fg-tertiary font-medium text-xs sticky left-0 bg-bg-primary">
                    &nbsp;
                  </th>
                  {tiers.map((tier) => (
                    <th
                      key={tier}
                      className="text-right py-2 text-fg-tertiary font-medium px-2 text-xs"
                    >
                      {tierConfig[tier].label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border-secondary">
                <tr>
                  <td className="py-2 text-fg-secondary text-xs sticky left-0 bg-bg-primary">Materials</td>
                  {tierPricing.map((p, i) => (
                    <td key={i} className="py-2 text-right px-2 text-fg-primary text-xs tabular-nums">
                      {formatCurrency(p.materialsCost)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2 text-fg-secondary text-xs sticky left-0 bg-bg-primary">Labor</td>
                  {tierPricing.map((p, i) => (
                    <td key={i} className="py-2 text-right px-2 text-fg-primary text-xs tabular-nums">
                      {formatCurrency(p.laborCost)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2 text-fg-secondary text-xs sticky left-0 bg-bg-primary">Your Cost</td>
                  {tierPricing.map((p, i) => (
                    <td key={i} className="py-2 text-right px-2 text-fg-primary text-xs tabular-nums">
                      {formatCurrency(p.totalContractorCost)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2 text-fg-secondary font-medium text-xs sticky left-0 bg-bg-primary">
                    Price
                  </td>
                  {tierPricing.map((p, i) => (
                    <td key={i} className="py-2 text-right px-2 font-bold text-fg-primary text-xs tabular-nums">
                      {formatCurrency(p.totalPrice)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2 text-fg-secondary text-xs sticky left-0 bg-bg-primary">Margin</td>
                  {tierPricing.map((p, i) => (
                    <td key={i} className="py-2 text-right px-2">
                      <div className="flex justify-end">
                        <MarginIndicator percent={p.grossMarginPercent} />
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Sticky Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-bg-primary border-t border-border-secondary shadow-lg">
        <div className="flex items-center justify-between gap-3 px-4 py-3 pb-[calc(12px+env(safe-area-inset-bottom,0px))]">
          <Button
            variant="secondary"
            size="lg"
            className="flex-1"
            onClick={() => router.push("/new-proposal/builder")}
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Builder
          </Button>
          <Button
            variant="primary"
            size="lg"
            className="flex-1"
            rightIcon={<ArrowRight className="w-5 h-5" />}
            onClick={() => router.push("/new-proposal/preview")}
          >
            Preview
          </Button>
        </div>
      </div>
    </div>
  );
}
