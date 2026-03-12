"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button, Card, Badge } from "@/components/ui";
import { useProposal } from "@/context/ProposalContext";
import { getDefaultBuilds } from "@/lib/builds";
import { calculateTierPricing, formatCurrency } from "@/lib/pricing";
import {
  Send,
  Check,
  Shield,
  Calendar,
  User,
  Mail,
  Phone,
  FileText,
  Link2,
} from "lucide-react";
import type { TierKey, BidPerfectReport, TierPricing } from "@/types";
import bidPerfectData from "@/data/bid-perfect-report.json";

const tierConfig: Record<
  TierKey,
  { label: string; color: "gray" | "brand" | "success"; recommended: boolean }
> = {
  good: { label: "Good", color: "gray", recommended: false },
  better: { label: "Better", color: "brand", recommended: true },
  best: { label: "Best", color: "success", recommended: false },
};

export default function ProposalPreviewPage() {
  const router = useRouter();
  const { state, dispatch } = useProposal();
  const [deliveryMethod, setDeliveryMethod] = useState<"link" | "pdf">("link");
  const [homeownerName, setHomeownerName] = useState("");
  const [homeownerEmail, setHomeownerEmail] = useState("");
  const [homeownerPhone, setHomeownerPhone] = useState("");
  const [personalNote, setPersonalNote] = useState("");
  const [installDate, setInstallDate] = useState("");

  useEffect(() => {
    if (!state.builds) {
      dispatch({ type: "SET_BUILDS", payload: getDefaultBuilds() });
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
  const tierPricing: Record<TierKey, TierPricing> = {
    good: calculateTierPricing(builds.good, report, markup),
    better: calculateTierPricing(builds.better, report, markup),
    best: calculateTierPricing(builds.best, report, markup),
  };

  function handleSend() {
    router.push("/new-proposal/sent");
  }

  return (
    <div className="space-y-4 pb-28">
      {/* Send Settings */}
      <Card>
        <h2 className="text-base font-semibold font-display text-fg-primary mb-3">
          Homeowner Details
        </h2>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-fg-secondary block mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-quaternary" />
              <input
                type="text"
                value={homeownerName}
                onChange={(e) => setHomeownerName(e.target.value)}
                placeholder="Jane Smith"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base placeholder:text-fg-quaternary focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-fg-secondary block mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-quaternary" />
              <input
                type="email"
                value={homeownerEmail}
                onChange={(e) => setHomeownerEmail(e.target.value)}
                placeholder="jane@email.com"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base placeholder:text-fg-quaternary focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-fg-secondary block mb-1.5">
              Phone
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-quaternary" />
              <input
                type="tel"
                value={homeownerPhone}
                onChange={(e) => setHomeownerPhone(e.target.value)}
                placeholder="(303) 555-0123"
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base placeholder:text-fg-quaternary focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Delivery Method */}
      <Card>
        <h2 className="text-base font-semibold font-display text-fg-primary mb-3">
          Delivery Method
        </h2>
        <div className="space-y-3">
          <button
            onClick={() => setDeliveryMethod("link")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-colors text-left min-h-[44px] ${
              deliveryMethod === "link"
                ? "border-brand-500 bg-brand-25"
                : "border-border-secondary active:bg-bg-secondary"
            }`}
          >
            <Link2
              className={`w-5 h-5 shrink-0 ${deliveryMethod === "link" ? "text-brand-600" : "text-fg-quaternary"}`}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-fg-primary">
                Shareable Link
              </p>
              <p className="text-xs text-fg-tertiary">
                Send via email or text message
              </p>
            </div>
            {deliveryMethod === "link" && (
              <Check className="w-4 h-4 text-brand-600 shrink-0" />
            )}
          </button>
          <button
            onClick={() => setDeliveryMethod("pdf")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-colors text-left min-h-[44px] ${
              deliveryMethod === "pdf"
                ? "border-brand-500 bg-brand-25"
                : "border-border-secondary active:bg-bg-secondary"
            }`}
          >
            <FileText
              className={`w-5 h-5 shrink-0 ${deliveryMethod === "pdf" ? "text-brand-600" : "text-fg-quaternary"}`}
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-fg-primary">
                PDF Download
              </p>
              <p className="text-xs text-fg-tertiary">
                Generate a PDF to print or email
              </p>
            </div>
            {deliveryMethod === "pdf" && (
              <Check className="w-4 h-4 text-brand-600 shrink-0" />
            )}
          </button>
        </div>
      </Card>

      {/* Install Date & Note */}
      <Card>
        <div className="space-y-3">
          <div>
            <label className="text-sm font-medium text-fg-secondary block mb-1.5">
              Suggested Install Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-fg-quaternary" />
              <input
                type="date"
                value={installDate}
                onChange={(e) => setInstallDate(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base focus:outline-none focus:border-border-brand focus:shadow-focus-ring"
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-fg-secondary block mb-1.5">
              Personal Note (optional)
            </label>
            <textarea
              value={personalNote}
              onChange={(e) => setPersonalNote(e.target.value)}
              placeholder="Hi Jane, thanks for letting us come out..."
              rows={3}
              className="w-full px-3.5 py-2.5 rounded-lg border border-border-secondary bg-bg-primary text-fg-primary text-base placeholder:text-fg-quaternary focus:outline-none focus:border-border-brand focus:shadow-focus-ring resize-none"
            />
          </div>
        </div>
      </Card>

      {/* Divider */}
      <div className="flex items-center gap-3 py-1">
        <div className="flex-1 h-px bg-border-secondary" />
        <span className="text-xs font-medium text-fg-quaternary uppercase tracking-wider">
          Preview
        </span>
        <div className="flex-1 h-px bg-border-secondary" />
      </div>

      {/* Proposal Document Preview */}
      <Card className="overflow-hidden">
        {/* Contractor Header */}
        <div className="bg-bg-brand-primary p-4 -mx-4 -mt-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-lg flex items-center justify-center">
              <span className="text-fg-white font-bold text-base">R</span>
            </div>
            <div>
              <h2 className="text-base font-bold font-display text-fg-white">
                Rivera Roofing
              </h2>
              <p className="text-xs text-white/70">
                Licensed & Insured · Arvada, CO
              </p>
            </div>
          </div>
        </div>

        {/* Property Info */}
        <div className="mb-4">
          <h3 className="text-lg font-bold font-display text-fg-primary mb-1">
            Roofing Proposal
          </h3>
          <p className="text-sm text-fg-tertiary">
            {report.address || "1247 Elm Street, Arvada, CO 80002"}
          </p>
          <p className="text-xs text-fg-quaternary mt-1">
            {report.totalSquares} squares · {report.pitch} pitch ·{" "}
            {report.complexity} complexity
          </p>
        </div>

        {/* Aerial Image */}
        <div className="relative h-36 bg-gray-100 rounded-lg overflow-hidden mb-4">
          <Image
            src={report.aerialImageUrl}
            alt="Aerial view"
            fill
            className="object-cover"
          />
        </div>

        {/* Tier Cards — Stacked vertically on mobile */}
        <div className="space-y-3 mb-4">
          {tiers.map((tier) => {
            const config = tierConfig[tier];
            const pricing = tierPricing[tier];

            return (
              <div
                key={tier}
                className={`rounded-lg border p-3 ${
                  config.recommended
                    ? "border-brand-500 ring-1 ring-brand-500"
                    : "border-border-secondary"
                }`}
              >
                <div className="flex items-start justify-between mb-1">
                  <div>
                    {config.recommended && (
                      <Badge color="brand" size="sm" className="mb-1.5">
                        Recommended
                      </Badge>
                    )}
                    <h4 className="text-sm font-semibold text-fg-primary">
                      {builds[tier].label}
                    </h4>
                    <p className="text-xs text-fg-tertiary">
                      {builds[tier].brand}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold font-display text-fg-primary">
                      {formatCurrency(pricing.totalPrice)}
                    </p>
                    <p className="text-xs text-fg-quaternary">
                      {formatCurrency(pricing.pricePerSquare)}/sq
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                  {builds[tier].features.slice(0, 3).map((f, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1 text-xs text-fg-secondary"
                    >
                      <Check className="w-3 h-3 text-success-500 shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>

                <div className="mt-2 pt-2 border-t border-border-secondary">
                  <div className="flex items-center gap-1 text-xs text-fg-tertiary">
                    <Shield className="w-3 h-3" />
                    {builds[tier].warranty.years}-yr{" "}
                    {builds[tier].warranty.type}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="border-t border-border-secondary pt-3 text-center">
          <p className="text-xs text-fg-quaternary">
            Proposal valid for 30 days · Powered by ATB Blue
          </p>
        </div>
      </Card>

      {/* Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-bg-primary border-t border-border-secondary px-4 pt-3 z-30" style={{ paddingBottom: "calc(12px + var(--safe-area-bottom, 0px))" }}>
        <Button
          variant="primary"
          size="xl"
          className="w-full"
          rightIcon={<Send className="w-5 h-5" />}
          onClick={handleSend}
        >
          Send Proposal
        </Button>
      </div>
    </div>
  );
}
