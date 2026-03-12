"use client";

import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import { Card, Badge } from "@/components/ui";
import { Check, Shield, Clock, Star, ArrowRight, Phone } from "lucide-react";
import { getDefaultBuilds } from "@/lib/builds";
import { calculateTierPricing, formatCurrency } from "@/lib/pricing";
import type { TierKey, BidPerfectReport } from "@/types";
import bidPerfectData from "@/data/bid-perfect-report.json";

const tierConfig: Record<
  TierKey,
  { label: string; tagline: string; recommended: boolean }
> = {
  good: {
    label: "Value Package",
    tagline: "Reliable protection at the best price",
    recommended: false,
  },
  better: {
    label: "Standard Package",
    tagline: "The perfect balance of quality and value",
    recommended: true,
  },
  best: {
    label: "Premium Package",
    tagline: "Top-tier materials with maximum warranty",
    recommended: false,
  },
};

const defaultMarkup = {
  laborPerSquare: 75,
  overheadPercent: 10,
  profitMarginPercent: 15,
  itemMarkups: {},
};

export default function ProposalLandingPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const builds = getDefaultBuilds();
  const report = bidPerfectData as BidPerfectReport;
  const tiers: TierKey[] = ["good", "better", "best"];

  const tierPricing = {
    good: calculateTierPricing(builds.good, report, defaultMarkup),
    better: calculateTierPricing(builds.better, report, defaultMarkup),
    best: calculateTierPricing(builds.best, report, defaultMarkup),
  };

  const daysLeft = 27;

  return (
    <div>
      {/* Hero Section */}
      <div className="text-center mb-6">
        <h1 className="text-xl font-bold font-display text-fg-primary mb-1">
          Your Roofing Proposal
        </h1>
        <p className="text-sm text-fg-tertiary">
          {report.address || "1247 Elm Street, Arvada, CO 80002"}
        </p>
        <div className="flex items-center justify-center gap-2 mt-2">
          <Clock className="w-4 h-4 text-warning-500" />
          <span className="text-xs text-warning-700">
            Expires in {daysLeft} days
          </span>
        </div>
      </div>

      {/* Aerial Image */}
      <Card padding="none" className="mb-6 overflow-hidden">
        <div className="relative h-44 bg-gray-100">
          <Image
            src={report.aerialImageUrl}
            alt="Your roof"
            fill
            className="object-cover"
          />
          <div className="absolute bottom-3 left-3">
            <Badge color="gray" size="sm">
              {report.totalSquares} squares · {report.pitch} pitch
            </Badge>
          </div>
        </div>
      </Card>

      {/* Tier Cards — stacked on mobile */}
      <div className="space-y-4">
        {tiers.map((tier) => {
          const config = tierConfig[tier];
          const pricing = tierPricing[tier];
          const build = builds[tier];

          return (
            <Card
              key={tier}
              className={`relative ${
                config.recommended
                  ? "ring-2 ring-brand-500 ring-offset-2"
                  : ""
              }`}
            >
              {config.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge color="brand" size="sm">
                    <Star className="w-3 h-3 mr-1" />
                    Recommended
                  </Badge>
                </div>
              )}

              <div className={config.recommended ? "pt-2" : ""}>
                <h3 className="text-lg font-semibold font-display text-fg-primary">
                  {config.label}
                </h3>
                <p className="text-xs text-fg-tertiary mt-0.5">
                  {config.tagline}
                </p>

                <div className="mt-3 mb-3">
                  <p className="text-3xl font-bold font-display text-fg-primary">
                    {formatCurrency(pricing.totalPrice)}
                  </p>
                  <p className="text-xs text-fg-quaternary">
                    {formatCurrency(pricing.pricePerSquare)}/sq · all-in price
                  </p>
                </div>

                {/* Key Features */}
                <div className="space-y-2 mb-3">
                  {build.features.slice(0, 4).map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-sm text-fg-secondary"
                    >
                      <Check className="w-4 h-4 text-success-500 shrink-0 mt-0.5" />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Warranty */}
                <div className="flex items-center gap-1.5 text-xs text-fg-tertiary mb-4 pb-4 border-b border-border-secondary">
                  <Shield className="w-3.5 h-3.5" />
                  {build.warranty.years}-year {build.warranty.type} warranty
                </div>

                {/* CTA — larger touch target */}
                <button
                  onClick={() =>
                    router.push(`/proposal/${id}/detail?tier=${tier}`)
                  }
                  className={`w-full min-h-[48px] py-3 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                    config.recommended
                      ? "bg-bg-brand-primary text-fg-white active:bg-brand-700"
                      : "bg-bg-secondary text-fg-primary active:bg-gray-100 border border-border-secondary"
                  }`}
                >
                  Select This Option
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Contractor Info with tap-to-call */}
      <Card className="mt-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center">
            <span className="text-brand-700 font-bold">R</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-fg-primary">
              Rivera Roofing
            </p>
            <p className="text-xs text-fg-tertiary">
              marcus@riveraroofing.com
            </p>
          </div>
        </div>
        <p className="text-sm text-fg-tertiary mt-3">
          Licensed, insured, and serving the Denver metro area since 2018.
        </p>
        {/* Tap-to-call CTA */}
        <a
          href="tel:+13035550199"
          className="mt-3 w-full min-h-[44px] py-2.5 px-4 rounded-lg border border-border-secondary bg-bg-secondary text-sm font-medium text-fg-primary flex items-center justify-center gap-2 active:bg-gray-100 transition-colors"
        >
          <Phone className="w-4 h-4 text-brand-600" />
          Call (303) 555-0199
        </a>
      </Card>
    </div>
  );
}
