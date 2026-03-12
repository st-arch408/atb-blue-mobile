"use client";

import { useRouter, useParams } from "next/navigation";
import { Button, Card, Badge } from "@/components/ui";
import { MobileHeader } from "@/components/layout/MobileHeader";
import {
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Minus,
  Shield,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import bidPerfectData from "@/data/bid-perfect-report.json";
import premiumData from "@/data/premium-report.json";
import type { BidPerfectReport, PremiumReport } from "@/types";

function VarianceIndicator({
  original,
  actual,
  unit,
}: {
  original: number;
  actual: number;
  unit: string;
}) {
  const diff = actual - original;
  const pct = original > 0 ? Math.round((diff / original) * 100) : 0;

  if (Math.abs(pct) < 2) {
    return (
      <div className="flex items-center gap-1 text-xs text-fg-tertiary">
        <Minus className="w-3 h-3" />
        No change
      </div>
    );
  }

  if (diff > 0) {
    return (
      <div className="flex items-center gap-1 text-xs text-warning-700">
        <TrendingUp className="w-3 h-3" />+{pct}% ({actual} {unit})
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1 text-xs text-success-700">
      <TrendingDown className="w-3 h-3" />
      {pct}% ({actual} {unit})
    </div>
  );
}

export default function JobDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const bidPerfect = bidPerfectData as BidPerfectReport;
  const premium = premiumData as PremiumReport;

  return (
    <div className="min-h-screen bg-bg-secondary">
      <MobileHeader
        title="Job Detail"
        showBack
        backHref="/"
        actions={
          <Badge color="success" size="sm">Accepted</Badge>
        }
      />

      <div className="px-4 py-4 space-y-4 pb-[calc(56px+var(--safe-area-bottom,0px)+16px)]">
        {/* Address */}
        <p className="text-sm text-fg-tertiary">{premium.address}</p>

        {/* Premium Upgrade Banner */}
        <Card className="border-brand-200 bg-brand-25">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-brand-100 rounded-full flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-brand-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                <h2 className="text-sm font-semibold font-display text-fg-primary">
                  Premium Data Available
                </h2>
                <Badge color="brand" size="sm">
                  Free Upgrade
                </Badge>
              </div>
              <p className="text-xs text-fg-tertiary">
                Exact linear measurements now available for precise material ordering.
              </p>
            </div>
          </div>
        </Card>

        {/* Bid Perfect (Original) */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Badge color="gray" size="sm">
              Bid Perfect
            </Badge>
            <span className="text-xs text-fg-quaternary">Original estimate</span>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Total Squares</span>
              <span className="font-medium text-fg-primary">
                {bidPerfect.totalSquares}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Pitch</span>
              <span className="font-medium text-fg-primary">
                {bidPerfect.pitch}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Facets</span>
              <span className="font-medium text-fg-primary">
                {bidPerfect.facetCount}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Complexity</span>
              <span className="font-medium text-fg-primary capitalize">
                {bidPerfect.complexity}
              </span>
            </div>
          </div>
        </Card>

        {/* Premium (Exact) */}
        <Card className="ring-1 ring-brand-200">
          <div className="flex items-center gap-2 mb-3">
            <Badge color="brand" size="sm">
              Premium
            </Badge>
            <span className="text-xs text-fg-quaternary">Exact measurements</span>
          </div>
          <div className="space-y-2.5 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-fg-tertiary">Total Squares</span>
              <div className="text-right">
                <span className="font-medium text-fg-primary block">
                  {premium.totalSquares}
                </span>
                <VarianceIndicator
                  original={bidPerfect.totalSquares}
                  actual={premium.totalSquares}
                  unit="sq"
                />
              </div>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Ridge Length</span>
              <span className="font-medium text-fg-primary">
                {premium.ridgeLength} ft
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Hip Length</span>
              <span className="font-medium text-fg-primary">
                {premium.hipLength} ft
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Valley Length</span>
              <span className="font-medium text-fg-primary">
                {premium.valleyLength} ft
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Eave Length</span>
              <span className="font-medium text-fg-primary">
                {premium.eaveLength} ft
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Rake Length</span>
              <span className="font-medium text-fg-primary">
                {premium.rakeLength} ft
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Waste Factor</span>
              <span className="font-medium text-fg-primary">
                {premium.wasteFactorPercent}%
              </span>
            </div>
          </div>
        </Card>

        {/* Variance Alert */}
        {Math.abs(premium.totalSquares - bidPerfect.totalSquares) > 1 && (
          <Card className="border-warning-200 bg-warning-25">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-warning-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-fg-primary">
                  Quantity Variance Detected
                </p>
                <p className="text-xs text-fg-tertiary mt-0.5">
                  The premium measurement shows{" "}
                  {premium.totalSquares - bidPerfect.totalSquares > 0 ? "more" : "fewer"}{" "}
                  squares than originally estimated. Your material order has been
                  adjusted to match exact quantities.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* CTA */}
        <Button
          variant="primary"
          size="xl"
          className="w-full"
          rightIcon={<ArrowRight className="w-5 h-5" />}
          onClick={() => router.push(`/job/${id}/order`)}
        >
          Review Material Order
        </Button>
      </div>
    </div>
  );
}
