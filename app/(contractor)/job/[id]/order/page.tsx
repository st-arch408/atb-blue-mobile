"use client";

import { useRouter, useParams } from "next/navigation";
import { Button, Card, Badge } from "@/components/ui";
import { MobileHeader } from "@/components/layout/MobileHeader";
import {
  Check,
  MapPin,
  Truck,
  Package,
} from "lucide-react";
import { getDefaultBuilds } from "@/lib/builds";
import { calculateQuantity, formatCurrency } from "@/lib/pricing";
import type { PremiumReport } from "@/types";
import premiumData from "@/data/premium-report.json";

export default function MaterialOrderPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const premium = premiumData as unknown as PremiumReport;
  const builds = getDefaultBuilds();
  const build = builds.better;

  const lineItems = [
    {
      material: build.shingle,
      quantity: calculateQuantity(build.shingle, premium, premium.wasteFactorPercent / 100),
      label: "Shingles",
    },
    {
      material: build.underlayment,
      quantity: calculateQuantity(build.underlayment, premium, 0.1),
      label: "Underlayment",
    },
    {
      material: build.starterStrip,
      quantity: Math.ceil(premium.eaveLength / build.starterStrip.coveragePer),
      label: "Starter Strip",
    },
    {
      material: build.ridgeCap,
      quantity: Math.ceil(premium.ridgeLength / build.ridgeCap.coveragePer),
      label: "Ridge Cap",
    },
    {
      material: build.ventilation,
      quantity: Math.ceil(premium.totalSquares / 3),
      label: "Ventilation",
    },
  ];

  const totalCost = lineItems.reduce(
    (sum, item) => sum + item.material.unitCost * item.quantity,
    0
  );

  function handleConfirmOrder() {
    router.push(`/job/${id}/tracking`);
  }

  return (
    <div className="min-h-screen bg-bg-secondary">
      <MobileHeader title="Materials Order" showBack />

      <div className="px-4 py-4 space-y-4 pb-40">
        {/* Order subtitle */}
        <p className="text-sm text-fg-tertiary">
          Review and confirm your material order from QXO.
        </p>

        {/* Order Items as Cards */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Package className="w-4 h-4 text-fg-quaternary" />
            <h2 className="text-base font-semibold font-display text-fg-primary">
              Order Items
            </h2>
            <Badge color="brand" size="sm">
              {build.label}
            </Badge>
          </div>

          <div className="space-y-3">
            {lineItems.map((item) => (
              <div
                key={item.label}
                className="border border-border-secondary rounded-lg p-3"
              >
                <div className="flex items-start justify-between mb-1">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-fg-primary">
                      {item.label}
                    </p>
                    <p className="text-xs text-fg-tertiary truncate">
                      {item.material.name}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-fg-primary ml-3 shrink-0">
                    {formatCurrency(item.material.unitCost * item.quantity)}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs text-fg-quaternary">
                  <span>SKU: {item.material.sku}</span>
                  <span>
                    {item.quantity} {item.material.unit}s × {formatCurrency(item.material.unitCost)}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Wholesale Total */}
          <div className="mt-4 pt-3 border-t-2 border-border-primary flex items-center justify-between">
            <span className="text-sm font-semibold text-fg-primary">
              Wholesale Total
            </span>
            <span className="text-lg font-bold font-display text-fg-primary">
              {formatCurrency(totalCost)}
            </span>
          </div>
        </Card>

        {/* Branch Location */}
        <Card>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-fg-quaternary" />
            <h3 className="text-sm font-semibold text-fg-primary">
              Branch Location
            </h3>
          </div>
          <p className="text-sm text-fg-primary font-medium">
            QXO Denver West
          </p>
          <p className="text-xs text-fg-tertiary mt-0.5">
            4200 W Colfax Ave, Denver, CO 80204
          </p>
          <p className="text-xs text-fg-tertiary">(303) 555-0300</p>
        </Card>

        {/* Delivery Details */}
        <Card>
          <div className="flex items-center gap-2 mb-2">
            <Truck className="w-4 h-4 text-fg-quaternary" />
            <h3 className="text-sm font-semibold text-fg-primary">
              Delivery Details
            </h3>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Deliver to</span>
              <span className="text-fg-primary text-right">{premium.address}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-fg-tertiary">Est. Delivery</span>
              <span className="font-medium text-fg-primary">Feb 24, 2026</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Sticky Bottom CTA — positioned above BottomTabBar */}
      <div className="fixed left-0 right-0 bg-bg-primary border-t border-border-secondary px-4 pt-3 z-30" style={{ bottom: "calc(56px + var(--safe-area-bottom, 0px))", paddingBottom: "12px" }}>
        <div className="flex items-center gap-3">
          <Button
            variant="secondary"
            size="xl"
            className="flex-1"
            onClick={() => router.back()}
          >
            Back
          </Button>
          <Button
            variant="primary"
            size="xl"
            className="flex-[2]"
            rightIcon={<Check className="w-5 h-5" />}
            onClick={handleConfirmOrder}
          >
            Confirm Order
          </Button>
        </div>
      </div>
    </div>
  );
}
