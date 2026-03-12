"use client";

import { useRouter, useParams } from "next/navigation";
import { Card, Badge, Button } from "@/components/ui";
import { MobileHeader } from "@/components/layout/MobileHeader";
import {
  CheckCircle,
  Clock,
  Truck,
  Package,
  MapPin,
  Calendar,
  Camera,
} from "lucide-react";
import premiumData from "@/data/premium-report.json";

const steps = [
  {
    label: "Order Placed",
    description: "Materials ordered from QXO Denver West",
    date: "Feb 19, 2026 · 2:30 PM",
    status: "completed" as const,
    icon: Package,
  },
  {
    label: "Processing",
    description: "Order is being prepared at the branch",
    date: "Feb 20, 2026 · 9:15 AM",
    status: "completed" as const,
    icon: Clock,
  },
  {
    label: "Shipped",
    description: "Materials loaded for delivery",
    date: "Feb 23, 2026 · 7:00 AM",
    status: "current" as const,
    icon: Truck,
  },
  {
    label: "Delivered",
    description: "Materials delivered to job site",
    date: "Est. Feb 24, 2026",
    status: "upcoming" as const,
    icon: CheckCircle,
  },
];

export default function DeliveryTrackingPage() {
  const router = useRouter();
  const params = useParams();

  return (
    <div className="min-h-screen bg-bg-secondary">
      <MobileHeader
        title="Delivery Tracking"
        showBack
        actions={
          <Badge color="brand" size="sm">In Transit</Badge>
        }
      />

      <div className="px-4 py-4 space-y-4 pb-[calc(56px+var(--safe-area-bottom,0px)+16px)]">
        {/* Address */}
        <p className="text-sm text-fg-tertiary">{premiumData.address}</p>

        {/* Status Timeline */}
        <Card>
          <h2 className="text-base font-semibold font-display text-fg-primary mb-4">
            Order Status
          </h2>

          <div className="relative">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isLast = index === steps.length - 1;

              return (
                <div key={step.label} className="flex gap-3 relative">
                  {/* Connector Line */}
                  {!isLast && (
                    <div
                      className={`absolute left-[18px] top-9 w-0.5 h-full ${
                        step.status === "completed"
                          ? "bg-success-500"
                          : step.status === "current"
                            ? "bg-gradient-to-b from-brand-500 to-border-secondary"
                            : "bg-border-secondary"
                      }`}
                    />
                  )}

                  {/* Icon */}
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 z-10 ${
                      step.status === "completed"
                        ? "bg-success-50 text-success-500"
                        : step.status === "current"
                          ? "bg-brand-50 text-brand-600 ring-2 ring-brand-200"
                          : "bg-bg-secondary text-fg-quaternary"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  {/* Content */}
                  <div className={`${isLast ? "pb-0" : "pb-6"}`}>
                    <p
                      className={`text-sm font-semibold ${
                        step.status === "upcoming"
                          ? "text-fg-quaternary"
                          : "text-fg-primary"
                      }`}
                    >
                      {step.label}
                      {step.status === "current" && (
                        <span className="ml-2 inline-flex items-center">
                          <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse" />
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-fg-tertiary mt-0.5">
                      {step.description}
                    </p>
                    <p className="text-xs text-fg-quaternary mt-0.5">
                      {step.date}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Delivery Window */}
        <Card>
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-4 h-4 text-fg-quaternary" />
            <h3 className="text-sm font-semibold text-fg-primary">
              Delivery Window
            </h3>
          </div>
          <p className="text-lg font-bold font-display text-fg-primary">
            Feb 24, 2026
          </p>
          <p className="text-xs text-fg-tertiary mt-0.5">
            Between 7:00 AM – 12:00 PM
          </p>
        </Card>

        {/* Delivery Address */}
        <Card>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-fg-quaternary" />
            <h3 className="text-sm font-semibold text-fg-primary">
              Delivery Address
            </h3>
          </div>
          <p className="text-sm text-fg-primary font-medium">
            {premiumData.address}
          </p>
          <p className="text-xs text-fg-tertiary mt-0.5">
            Materials will be staged in driveway
          </p>
        </Card>

        {/* Proof of Delivery */}
        <Card>
          <div className="flex items-center gap-2 mb-2">
            <Camera className="w-4 h-4 text-fg-quaternary" />
            <h3 className="text-sm font-semibold text-fg-primary">
              Proof of Delivery
            </h3>
          </div>
          <div className="bg-bg-secondary rounded-lg p-6 flex flex-col items-center justify-center text-center">
            <Camera className="w-7 h-7 text-fg-quaternary mb-2" />
            <p className="text-sm text-fg-tertiary">
              Photos will appear here after delivery
            </p>
            <p className="text-xs text-fg-quaternary mt-1">
              Driver will photograph material drop-off
            </p>
          </div>
        </Card>

        {/* Back to Dashboard */}
        <Button
          variant="primary"
          size="xl"
          className="w-full"
          onClick={() => router.push("/")}
        >
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
