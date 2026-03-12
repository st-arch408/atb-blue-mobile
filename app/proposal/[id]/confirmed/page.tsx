"use client";

import { useSearchParams } from "next/navigation";
import { Card, Badge } from "@/components/ui";
import {
  CheckCircle,
  Truck,
  Calendar,
  Phone,
  Mail,
  Shield,
  Package,
} from "lucide-react";
import { getDefaultBuilds } from "@/lib/builds";
import { calculateTierPricing, formatCurrency } from "@/lib/pricing";
import type { TierKey, BidPerfectReport } from "@/types";
import bidPerfectData from "@/data/bid-perfect-report.json";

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

export default function ConfirmedPage() {
  const searchParams = useSearchParams();
  const tier = (searchParams.get("tier") || "better") as TierKey;

  const builds = getDefaultBuilds();
  const report = bidPerfectData as BidPerfectReport;
  const build = builds[tier];
  const pricing = calculateTierPricing(build, report, defaultMarkup);
  const depositAmount = Math.round(pricing.totalPrice * 0.1);

  return (
    <div className="text-center">
      {/* Success Icon */}
      <div className="w-16 h-16 bg-success-50 rounded-full flex items-center justify-center mx-auto mb-5">
        <CheckCircle className="w-8 h-8 text-success-500" />
      </div>

      <h1 className="text-xl font-bold font-display text-fg-primary mb-2">
        Your Project is Confirmed!
      </h1>
      <p className="text-sm text-fg-tertiary mb-6">
        Thank you for choosing Rivera Roofing. We&apos;re excited to get
        started on your new roof.
      </p>

      {/* Confirmation Summary */}
      <Card className="mb-5 text-left">
        <h2 className="text-base font-semibold font-display text-fg-primary mb-3">
          Project Summary
        </h2>
        <div className="space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-fg-tertiary">Package</span>
            <span className="font-medium text-fg-primary">
              {tierLabels[tier]}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-fg-tertiary">Product</span>
            <span className="font-medium text-fg-primary text-right max-w-[55%]">
              {build.shingle.name}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-fg-tertiary">Property</span>
            <span className="font-medium text-fg-primary text-right max-w-[55%]">
              {report.address}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-fg-tertiary">Total Price</span>
            <span className="font-bold text-fg-primary">
              {formatCurrency(pricing.totalPrice)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-fg-tertiary">Deposit Paid</span>
            <Badge color="success" size="sm">
              {formatCurrency(depositAmount)}
            </Badge>
          </div>
        </div>
      </Card>

      {/* Next Steps */}
      <Card className="mb-5 text-left">
        <h2 className="text-base font-semibold font-display text-fg-primary mb-4">
          What Happens Next
        </h2>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-brand-50 rounded-full flex items-center justify-center shrink-0">
              <Package className="w-4 h-4 text-brand-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-fg-primary">
                Materials Being Ordered
              </p>
              <p className="text-xs text-fg-tertiary">
                Your materials will be ordered from the nearest QXO branch
                and delivered to the job site.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-brand-50 rounded-full flex items-center justify-center shrink-0">
              <Calendar className="w-4 h-4 text-brand-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-fg-primary">
                Schedule Confirmation
              </p>
              <p className="text-xs text-fg-tertiary">
                Your contractor will reach out within 24 hours to confirm
                the installation date.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 bg-brand-50 rounded-full flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4 text-brand-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-fg-primary">
                Material Delivery
              </p>
              <p className="text-xs text-fg-tertiary">
                Materials will be delivered 1–2 days before your scheduled
                installation date.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Contractor Contact — with tap-to-call */}
      <Card className="text-left">
        <h2 className="text-base font-semibold text-fg-primary mb-3">
          Your Contractor
        </h2>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-brand-100 rounded-full flex items-center justify-center">
            <span className="text-brand-700 font-bold">R</span>
          </div>
          <div>
            <p className="text-sm font-semibold text-fg-primary">
              Rivera Roofing
            </p>
            <p className="text-xs text-fg-tertiary">Marcus Rivera, Owner</p>
          </div>
        </div>

        {/* Tap-to-call and email */}
        <div className="space-y-2 mb-3">
          <a
            href="tel:+13035550199"
            className="flex items-center gap-2 text-sm text-fg-secondary min-h-[44px] active:text-fg-primary transition-colors"
          >
            <Phone className="w-4 h-4 text-brand-600" />
            (303) 555-0199
          </a>
          <a
            href="mailto:marcus@riveraroofing.com"
            className="flex items-center gap-2 text-sm text-fg-secondary min-h-[44px] active:text-fg-primary transition-colors"
          >
            <Mail className="w-4 h-4 text-brand-600" />
            marcus@riveraroofing.com
          </a>
        </div>

        <div className="flex items-center gap-2 pt-3 border-t border-border-secondary">
          <Shield className="w-4 h-4 text-success-500" />
          <span className="text-xs text-fg-tertiary">
            Licensed & Insured · Warranty backed by {build.brand}
          </span>
        </div>
      </Card>

      {/* Tap-to-call CTA */}
      <a
        href="tel:+13035550199"
        className="mt-5 w-full min-h-[48px] py-3 px-4 rounded-lg bg-bg-brand-primary text-fg-white text-sm font-semibold flex items-center justify-center gap-2 active:bg-brand-700 transition-colors"
      >
        <Phone className="w-4 h-4" />
        Call Your Contractor
      </a>
    </div>
  );
}
