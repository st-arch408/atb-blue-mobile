"use client";

import { usePathname } from "next/navigation";
import clsx from "clsx";

const steps = [
  { label: "Address", path: "/new-proposal" },
  { label: "Payment", path: "/new-proposal/payment" },
  { label: "Builder", path: "/new-proposal/builder" },
  { label: "Send", path: "/new-proposal/preview" },
];

function getStepIndex(pathname: string): number {
  // Match from most specific to least specific
  if (pathname.startsWith("/new-proposal/sent")) return 3; // Complete
  if (pathname.startsWith("/new-proposal/preview")) return 3;
  if (pathname.startsWith("/new-proposal/pricing")) return 2;
  if (pathname.startsWith("/new-proposal/builder")) return 2;
  if (pathname.startsWith("/new-proposal/results")) return 1;
  if (pathname.startsWith("/new-proposal/payment")) return 1;
  return 0; // /new-proposal (address)
}

export function MobileProgress() {
  const pathname = usePathname();
  const currentStep = getStepIndex(pathname);

  return (
    <div className="bg-bg-primary border-b border-border-secondary px-4 py-2">
      <div className="flex items-center gap-1">
        {steps.map((step, i) => {
          const isCompleted = i < currentStep;
          const isCurrent = i === currentStep;

          return (
            <div key={step.label} className="flex items-center flex-1 last:flex-none">
              {/* Dot */}
              <div className="flex flex-col items-center">
                <div
                  className={clsx(
                    "w-2.5 h-2.5 rounded-full transition-colors duration-200",
                    isCompleted && "bg-bg-brand-primary",
                    isCurrent && "bg-bg-brand-primary ring-[3px] ring-brand-100",
                    !isCompleted && !isCurrent && "bg-border-primary"
                  )}
                />
                <span
                  className={clsx(
                    "text-[10px] mt-1 whitespace-nowrap",
                    isCompleted || isCurrent
                      ? "text-fg-brand-primary font-semibold"
                      : "text-fg-quaternary font-medium"
                  )}
                >
                  {step.label}
                </span>
              </div>

              {/* Connecting line */}
              {i < steps.length - 1 && (
                <div
                  className={clsx(
                    "flex-1 h-[2px] mx-1 rounded-full mb-4",
                    i < currentStep ? "bg-bg-brand-primary" : "bg-border-secondary"
                  )}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
