"use client";

import clsx from "clsx";

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  size?: "sm" | "md";
  disabled?: boolean;
  className?: string;
}

function Toggle({
  checked,
  onChange,
  label,
  description,
  size = "md",
  disabled = false,
  className,
}: ToggleProps) {
  return (
    <div className={clsx("flex items-start gap-3", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={clsx(
          "relative inline-flex shrink-0 rounded-full transition-colors focus:outline-none focus:shadow-focus-ring p-1",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          checked ? "bg-bg-brand-primary" : "bg-gray-200",
          "h-6 w-11"
        )}
      >
        <span
          className={clsx(
            "inline-block rounded-full bg-white shadow-sm transition-transform",
            "h-5 w-5 -mt-0.5 -ml-0.5",
            checked && "translate-x-5"
          )}
        />
      </button>
      {(label || description) && (
        <div className="flex flex-col">
          {label && (
            <span className="text-sm font-medium text-fg-secondary">
              {label}
            </span>
          )}
          {description && (
            <span className="text-sm text-fg-tertiary">{description}</span>
          )}
        </div>
      )}
    </div>
  );
}

export { Toggle };
export type { ToggleProps };
