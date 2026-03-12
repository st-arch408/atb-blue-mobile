import clsx from "clsx";
import { Check } from "lucide-react";

interface Step {
  id: string;
  label: string;
  description?: string;
}

type StepStatus = "completed" | "current" | "upcoming";

interface ProgressProps {
  steps: Step[];
  currentStepId: string;
  className?: string;
}

function getStepStatus(
  steps: Step[],
  stepId: string,
  currentStepId: string
): StepStatus {
  const currentIndex = steps.findIndex((s) => s.id === currentStepId);
  const stepIndex = steps.findIndex((s) => s.id === stepId);
  if (stepIndex < currentIndex) return "completed";
  if (stepIndex === currentIndex) return "current";
  return "upcoming";
}

function Progress({ steps, currentStepId, className }: ProgressProps) {
  return (
    <div className={clsx("flex items-start", className)}>
      {steps.map((step, index) => {
        const status = getStepStatus(steps, step.id, currentStepId);
        const isLast = index === steps.length - 1;

        return (
          <div
            key={step.id}
            className={clsx("flex items-start", !isLast && "flex-1")}
          >
            <div className="flex flex-col items-center">
              <div
                className={clsx(
                  "flex items-center justify-center w-6 h-6 rounded-full border-2 transition-colors",
                  status === "completed" &&
                    "bg-bg-brand-primary border-bg-brand-primary",
                  status === "current" &&
                    "bg-bg-primary border-fg-brand-primary",
                  status === "upcoming" &&
                    "bg-bg-primary border-border-primary"
                )}
              >
                {status === "completed" ? (
                  <Check className="w-3 h-3 text-fg-white" />
                ) : (
                  <span
                    className={clsx(
                      "w-2 h-2 rounded-full",
                      status === "current"
                        ? "bg-bg-brand-primary"
                        : "bg-border-primary"
                    )}
                  />
                )}
              </div>
              <div className="mt-1.5 text-center">
                <p
                  className={clsx(
                    "text-[11px] font-medium leading-tight",
                    status === "current"
                      ? "text-fg-brand-primary"
                      : status === "completed"
                        ? "text-fg-primary"
                        : "text-fg-tertiary"
                  )}
                >
                  {step.label}
                </p>
              </div>
            </div>
            {!isLast && (
              <div
                className={clsx(
                  "flex-1 h-0.5 mt-3 mx-1",
                  status === "completed" ? "bg-bg-brand-primary" : "bg-border-secondary"
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export { Progress };
export type { ProgressProps, Step };
