"use client";

import { useRouter, useParams, useSearchParams } from "next/navigation";
import { Card, Button } from "@/components/ui";
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  PenTool,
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

export default function SignaturePage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params.id as string;
  const tier = (searchParams.get("tier") || "better") as TierKey;

  const [agreed, setAgreed] = useState(false);
  const [signatureName, setSignatureName] = useState("");

  const builds = getDefaultBuilds();
  const report = bidPerfectData as BidPerfectReport;
  const build = builds[tier];
  const pricing = calculateTierPricing(build, report, defaultMarkup);

  const canSign = agreed && signatureName.trim().length > 0;

  return (
    <div className="pb-24">
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1.5 text-sm text-fg-tertiary min-h-[44px] active:text-fg-primary transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Details
      </button>

      {/* Header — reduced size for mobile */}
      <div className="text-center mb-6">
        <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-3">
          <PenTool className="w-6 h-6 text-brand-600" />
        </div>
        <h1 className="text-xl font-bold font-display text-fg-primary">
          Sign Your Agreement
        </h1>
        <p className="text-sm text-fg-tertiary mt-1">
          Review the summary below and sign to proceed.
        </p>
      </div>

      {/* Order Summary */}
      <Card className="mb-5">
        <div className="flex items-center gap-2 mb-3">
          <FileText className="w-5 h-5 text-fg-quaternary" />
          <h2 className="text-base font-semibold text-fg-primary">
            Order Summary
          </h2>
        </div>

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
            <span className="text-fg-tertiary">Brand</span>
            <span className="font-medium text-fg-primary">{build.brand}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-fg-tertiary">Warranty</span>
            <span className="font-medium text-fg-primary">
              {build.warranty.years}-year {build.warranty.type}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-fg-tertiary">Property</span>
            <span className="font-medium text-fg-primary text-right max-w-[55%]">
              {report.address}
            </span>
          </div>
          <div className="border-t border-border-secondary pt-2.5">
            <div className="flex justify-between">
              <span className="font-semibold text-fg-primary">Total</span>
              <span className="text-xl font-bold font-display text-fg-primary">
                {formatCurrency(pricing.totalPrice)}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Terms */}
      <Card className="mb-5">
        <div className="bg-bg-secondary rounded-lg p-3 text-xs text-fg-tertiary leading-relaxed mb-4 max-h-28 overflow-y-auto">
          <p className="mb-2">
            By signing below, you authorize Rivera Roofing to perform the
            roofing work described in this proposal at the agreed-upon price.
            This agreement includes all materials and labor as specified.
          </p>
          <p className="mb-2">
            A deposit of 10% is required to confirm your project date.
            The remaining balance is due upon completion of the work.
          </p>
          <p>
            This proposal is valid for 30 days from the date issued. Pricing
            is subject to change after expiration. All work is guaranteed
            per the manufacturer warranty terms specified above.
          </p>
        </div>

        <label className="flex items-start gap-3 cursor-pointer min-h-[44px]">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 w-5 h-5 rounded border-border-primary text-brand-600 focus:ring-brand-500"
          />
          <span className="text-sm text-fg-secondary">
            I have read and agree to the terms and conditions above. I
            authorize the work described in this proposal.
          </span>
        </label>
      </Card>

      {/* Signature — reduced preview height */}
      <Card className="mb-5">
        <h3 className="text-base font-semibold text-fg-primary mb-3">
          Your Signature
        </h3>
        <div className="border-2 border-dashed border-border-secondary rounded-lg p-4 mb-4 flex items-center justify-center min-h-[80px]">
          {signatureName ? (
            <p
              className="text-2xl text-fg-primary"
              style={{ fontFamily: "cursive" }}
            >
              {signatureName}
            </p>
          ) : (
            <p className="text-sm text-fg-quaternary">
              Type your name below to sign
            </p>
          )}
        </div>
        <div>
          <label className="text-sm font-medium text-fg-secondary block mb-1.5">
            Type your full legal name
          </label>
          <input
            type="text"
            value={signatureName}
            onChange={(e) => setSignatureName(e.target.value)}
            placeholder="Jane Smith"
            className="w-full px-3.5 py-3 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base placeholder:text-fg-quaternary focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
          />
        </div>
      </Card>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-bg-primary border-t border-border-secondary px-4 py-3 pb-[calc(12px+env(safe-area-inset-bottom))] z-30">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          rightIcon={<ArrowRight className="w-5 h-5" />}
          onClick={() => router.push(`/proposal/${id}/deposit?tier=${tier}`)}
          disabled={!canSign}
        >
          Sign & Continue to Deposit
        </Button>
      </div>
    </div>
  );
}
