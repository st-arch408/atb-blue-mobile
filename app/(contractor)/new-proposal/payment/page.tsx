"use client";

import { useRouter } from "next/navigation";
import { Button, Card } from "@/components/ui";
import { useProposal } from "@/context/ProposalContext";
import { CreditCard, Shield } from "lucide-react";
import bidPerfectData from "@/data/bid-perfect-report.json";
import type { BidPerfectReport } from "@/types";

export default function PaymentPage() {
  const router = useRouter();
  const { state, dispatch } = useProposal();

  function handleConfirmPayment() {
    dispatch({
      type: "SET_REPORT",
      payload: bidPerfectData as BidPerfectReport,
    });
    router.push("/new-proposal/results");
  }

  return (
    <div className="flex flex-col min-h-[calc(100vh-56px-44px)]">
      <div className="flex-1">
        <Card padding="md">
          <div className="text-center mb-5">
            <div className="w-12 h-12 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <CreditCard className="w-6 h-6 text-brand-600" />
            </div>
            <h1 className="text-lg font-semibold font-display text-fg-primary">
              Confirm Payment
            </h1>
            <p className="mt-1 text-sm text-fg-tertiary">
              Generate a Bid Perfect measurement report
            </p>
          </div>

          {/* Order Summary */}
          <div className="bg-bg-secondary rounded-lg p-4 mb-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-fg-tertiary">Property</span>
              <span className="text-sm font-medium text-fg-primary text-right max-w-[60%] truncate">
                {state.address?.formatted || "1247 Elm Street, Arvada, CO"}
              </span>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-fg-tertiary">Report Type</span>
              <span className="text-sm font-medium text-fg-primary">
                Bid Perfect
              </span>
            </div>
            <div className="border-t border-border-secondary pt-3">
              <div className="flex items-center justify-between">
                <span className="text-base font-semibold text-fg-primary">
                  Total
                </span>
                <span className="text-xl font-bold font-display text-fg-primary">
                  $20.00
                </span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="flex items-center gap-3 p-3 border border-border-secondary rounded-lg mb-5">
            <div className="w-10 h-7 bg-gray-800 rounded flex items-center justify-center">
              <span className="text-xs text-white font-bold">VISA</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-fg-primary">
                Visa ending in 4242
              </p>
              <p className="text-xs text-fg-tertiary">Payment method on file</p>
            </div>
            <span className="text-xs text-fg-brand-primary font-medium shrink-0">
              Change
            </span>
          </div>

          {/* Security note */}
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-success-600 shrink-0" />
            <span className="text-xs text-fg-tertiary">
              Secure payment processed by QXO
            </span>
          </div>
        </Card>
      </div>

      {/* Sticky Bottom CTA */}
      <div
        className="sticky bottom-0 bg-bg-primary border-t border-border-secondary px-4 py-3 -mx-4 mt-4"
        style={{ paddingBottom: "calc(12px + var(--safe-area-bottom, 0px))" }}
      >
        <Button
          variant="primary"
          size="xl"
          className="w-full"
          onClick={handleConfirmPayment}
        >
          Confirm & Generate Report
        </Button>
      </div>
    </div>
  );
}
