"use client";

import { useRouter, useParams, useSearchParams } from "next/navigation";
import { Card, Button } from "@/components/ui";
import {
  ArrowLeft,
  CreditCard,
  Lock,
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

export default function DepositPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params.id as string;
  const tier = (searchParams.get("tier") || "better") as TierKey;

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [nameOnCard, setNameOnCard] = useState("");

  const builds = getDefaultBuilds();
  const report = bidPerfectData as BidPerfectReport;
  const pricing = calculateTierPricing(builds[tier], report, defaultMarkup);

  const depositAmount = Math.round(pricing.totalPrice * 0.1);
  const remaining = pricing.totalPrice - depositAmount;

  function handleSubmit() {
    router.push(`/proposal/${id}/confirmed?tier=${tier}`);
  }

  return (
    <div className="pb-24">
      {/* Back */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1.5 text-sm text-fg-tertiary min-h-[44px] active:text-fg-primary transition-colors mb-4"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Signature
      </button>

      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-3">
          <CreditCard className="w-6 h-6 text-brand-600" />
        </div>
        <h1 className="text-xl font-bold font-display text-fg-primary">
          Secure Deposit
        </h1>
        <p className="text-sm text-fg-tertiary mt-1">
          Pay a 10% deposit to confirm your project date.
        </p>
      </div>

      {/* Payment Summary */}
      <Card className="mb-5">
        <h2 className="text-base font-semibold text-fg-primary mb-3">
          Payment Summary
        </h2>
        <div className="space-y-2.5 text-sm">
          <div className="flex justify-between">
            <span className="text-fg-tertiary">
              {tierLabels[tier]} — Total
            </span>
            <span className="text-fg-primary">
              {formatCurrency(pricing.totalPrice)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-fg-tertiary">Deposit (10%)</span>
            <span className="font-semibold text-fg-primary">
              {formatCurrency(depositAmount)}
            </span>
          </div>
          <div className="border-t border-border-secondary pt-2.5">
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Due at completion</span>
              <span className="text-fg-primary">
                {formatCurrency(remaining)}
              </span>
            </div>
          </div>
        </div>
      </Card>

      {/* Payment Form — keep 2-col for expiry/cvc */}
      <Card className="mb-5">
        <h2 className="text-base font-semibold text-fg-primary mb-4">
          Payment Details
        </h2>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-fg-secondary block mb-1.5">
              Name on Card
            </label>
            <input
              type="text"
              value={nameOnCard}
              onChange={(e) => setNameOnCard(e.target.value)}
              placeholder="Jane Smith"
              className="w-full px-3.5 py-3 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base placeholder:text-fg-quaternary focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-fg-secondary block mb-1.5">
              Card Number
            </label>
            <div className="relative">
              <input
                type="text"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                placeholder="4242 4242 4242 4242"
                maxLength={19}
                inputMode="numeric"
                className="w-full px-3.5 py-3 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base placeholder:text-fg-quaternary focus:outline-none focus:border-border-brand focus:shadow-focus-ring pr-10"
              />
              <CreditCard className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-quaternary" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium text-fg-secondary block mb-1.5">
                Expiry
              </label>
              <input
                type="text"
                value={expiry}
                onChange={(e) => setExpiry(e.target.value)}
                placeholder="MM/YY"
                maxLength={5}
                inputMode="numeric"
                className="w-full px-3.5 py-3 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base placeholder:text-fg-quaternary focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-fg-secondary block mb-1.5">
                CVC
              </label>
              <input
                type="text"
                value={cvc}
                onChange={(e) => setCvc(e.target.value)}
                placeholder="123"
                maxLength={4}
                inputMode="numeric"
                className="w-full px-3.5 py-3 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base placeholder:text-fg-quaternary focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Security Note */}
      <div className="flex items-center gap-2 mb-5">
        <Lock className="w-4 h-4 text-success-600" />
        <span className="text-xs text-fg-tertiary">
          256-bit SSL encryption · Payment processed securely by QXO
        </span>
      </div>

      {/* Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-bg-primary border-t border-border-secondary px-4 py-3 pb-[calc(12px+env(safe-area-inset-bottom))] z-30">
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={handleSubmit}
        >
          Submit Deposit — {formatCurrency(depositAmount)}
        </Button>
      </div>
    </div>
  );
}
