"use client";

import { useRouter } from "next/navigation";
import { Button, Card, Badge } from "@/components/ui";
import {
  Check,
  CheckCircle,
  Copy,
  Mail,
  MessageSquare,
  ArrowRight,
  Plus,
  Clock,
} from "lucide-react";
import { useState } from "react";

export default function ProposalSentPage() {
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  const proposalLink = "https://atb.qxo.com/p/rv-1247elm";

  function handleCopyLink() {
    navigator.clipboard.writeText(proposalLink).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="pb-4">
      <Card padding="md" className="text-center">
        {/* Success Icon */}
        <div className="w-14 h-14 bg-success-50 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-7 h-7 text-success-500" />
        </div>

        <h1 className="text-xl font-bold font-display text-fg-primary mb-1.5">
          Proposal Sent!
        </h1>
        <p className="text-sm text-fg-tertiary mb-5">
          Your proposal for{" "}
          <span className="font-medium text-fg-secondary">
            1247 Elm Street, Arvada, CO
          </span>{" "}
          has been delivered.
        </p>

        {/* Delivery Details */}
        <div className="bg-bg-secondary rounded-lg p-3 mb-5 text-left">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-fg-quaternary" />
                <span className="text-sm text-fg-tertiary">Sent via</span>
              </div>
              <span className="text-sm font-medium text-fg-primary">
                Email & Text
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-fg-quaternary" />
                <span className="text-sm text-fg-tertiary">Recipient</span>
              </div>
              <span className="text-sm font-medium text-fg-primary">
                Jane Smith
              </span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-fg-quaternary" />
                <span className="text-sm text-fg-tertiary">Expires</span>
              </div>
              <span className="text-sm font-medium text-fg-primary">
                30 days
              </span>
            </div>
          </div>
        </div>

        {/* Proposal Link */}
        <div className="mb-5">
          <p className="text-xs text-fg-tertiary uppercase tracking-wider font-medium mb-2">
            Proposal Link
          </p>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-bg-secondary rounded-lg px-3 py-2.5 text-sm text-fg-secondary font-mono truncate text-left min-w-0">
              {proposalLink}
            </div>
            <Button
              variant="secondary"
              size="md"
              onClick={handleCopyLink}
              className="shrink-0"
            >
              {copied ? (
                <Check className="w-4 h-4 text-success-500" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Notification Info */}
        <div className="bg-brand-25 rounded-lg p-3 mb-5 text-left">
          <p className="text-sm text-brand-700">
            You&apos;ll be notified when the homeowner views or responds to your
            proposal.
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Button
            variant="primary"
            size="xl"
            className="w-full"
            rightIcon={<ArrowRight className="w-5 h-5" />}
            onClick={() => router.push("/")}
          >
            View in Pipeline
          </Button>
          <Button
            variant="secondary"
            size="xl"
            className="w-full"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => router.push("/new-proposal")}
          >
            Create Another Proposal
          </Button>
        </div>
      </Card>
    </div>
  );
}
