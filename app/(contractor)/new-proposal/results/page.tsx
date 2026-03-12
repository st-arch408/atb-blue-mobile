"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button, Card, Badge } from "@/components/ui";
import { useProposal } from "@/context/ProposalContext";
import { ArrowRight, Bookmark, Grid3X3, Triangle, Layers, SquareStack } from "lucide-react";

export default function BidPerfectResultsPage() {
  const router = useRouter();
  const { state } = useProposal();
  const report = state.report;

  const data = report || {
    totalSquares: 32,
    pitch: "6/12",
    complexity: "moderate" as const,
    facetCount: 8,
    aerialImageUrl: "/images/aerial-placeholder.svg",
    address: "1247 Elm Street, Arvada, CO 80002",
  };

  const complexityColor = {
    simple: "success" as const,
    moderate: "warning" as const,
    complex: "error" as const,
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-56px-44px)]">
      <div className="flex-1 space-y-4">
        {/* Report Ready Badge */}
        <div className="flex justify-center">
          <Badge color="success" dot size="md">
            Report Ready
          </Badge>
        </div>

        {/* Aerial Image */}
        <Card padding="none" className="overflow-hidden">
          <div className="relative h-48 bg-gray-100">
            <Image
              src={data.aerialImageUrl}
              alt="Aerial view of roof"
              fill
              className="object-cover"
            />
          </div>
        </Card>

        {/* Measurement Cards - 2x2 grid */}
        <div className="grid grid-cols-2 gap-3">
          <Card padding="sm">
            <div className="flex items-center gap-1.5 mb-1.5">
              <SquareStack className="w-3.5 h-3.5 text-fg-quaternary" />
              <span className="text-[11px] text-fg-tertiary uppercase tracking-wider font-medium">
                Squares
              </span>
            </div>
            <p className="text-2xl font-bold font-display text-fg-primary">
              {data.totalSquares}
            </p>
          </Card>

          <Card padding="sm">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Triangle className="w-3.5 h-3.5 text-fg-quaternary" />
              <span className="text-[11px] text-fg-tertiary uppercase tracking-wider font-medium">
                Pitch
              </span>
            </div>
            <p className="text-2xl font-bold font-display text-fg-primary">
              {data.pitch}
            </p>
          </Card>

          <Card padding="sm">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Layers className="w-3.5 h-3.5 text-fg-quaternary" />
              <span className="text-[11px] text-fg-tertiary uppercase tracking-wider font-medium">
                Complexity
              </span>
            </div>
            <Badge color={complexityColor[data.complexity]} size="md">
              {data.complexity.charAt(0).toUpperCase() + data.complexity.slice(1)}
            </Badge>
          </Card>

          <Card padding="sm">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Grid3X3 className="w-3.5 h-3.5 text-fg-quaternary" />
              <span className="text-[11px] text-fg-tertiary uppercase tracking-wider font-medium">
                Facets
              </span>
            </div>
            <p className="text-2xl font-bold font-display text-fg-primary">
              {data.facetCount}
            </p>
          </Card>
        </div>
      </div>

      {/* Sticky Bottom CTAs */}
      <div
        className="sticky bottom-0 bg-bg-primary border-t border-border-secondary px-4 py-3 -mx-4 mt-4 space-y-2"
        style={{ paddingBottom: "calc(12px + var(--safe-area-bottom, 0px))" }}
      >
        <Button
          variant="primary"
          size="xl"
          rightIcon={<ArrowRight className="w-5 h-5" />}
          onClick={() => router.push("/new-proposal/builder")}
          className="w-full"
        >
          Build Proposal
        </Button>
        <Button
          variant="secondary"
          size="lg"
          leftIcon={<Bookmark className="w-4 h-4" />}
          className="w-full"
        >
          Save for Later
        </Button>
      </div>
    </div>
  );
}
