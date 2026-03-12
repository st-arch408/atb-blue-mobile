"use client";

import { useState, useEffect, useCallback } from "react";
import clsx from "clsx";
import { ChevronDown, Check } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
  description?: string;
}

interface SelectProps {
  label?: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  hint?: string;
  className?: string;
}

function Select({
  label,
  options,
  value,
  onChange,
  placeholder = "Select...",
  error,
  hint,
  className,
}: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find((opt) => opt.value === value);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className={clsx("flex flex-col gap-1.5 w-full", className)}>
      {label && (
        <label className="text-sm font-medium text-fg-secondary">
          {label}
        </label>
      )}

      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          "w-full flex items-center justify-between h-11 px-3.5 border rounded-lg bg-bg-primary text-left transition-colors",
          error
            ? "border-border-error"
            : isOpen
              ? "border-border-brand shadow-focus-ring"
              : "border-border-primary"
        )}
      >
        <span
          className={clsx(
            "text-base truncate",
            selectedOption ? "text-fg-primary" : "text-fg-quaternary"
          )}
        >
          {selectedOption?.label || placeholder}
        </span>
        <ChevronDown
          className={clsx(
            "w-5 h-5 text-fg-quaternary transition-transform shrink-0",
            isOpen && "rotate-180"
          )}
        />
      </button>

      {/* Bottom sheet overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-gray-900/50"
            onClick={close}
          />

          {/* Bottom sheet */}
          <div className="relative w-full bg-bg-primary rounded-t-2xl shadow-xl max-h-[60vh] flex flex-col animate-slide-up">
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1 rounded-full bg-gray-300" />
            </div>

            {/* Title */}
            {label && (
              <div className="px-4 pb-3 border-b border-border-secondary">
                <h3 className="text-base font-semibold text-fg-primary">
                  {label}
                </h3>
              </div>
            )}

            {/* Options list */}
            <div className="overflow-auto flex-1 pb-[env(safe-area-inset-bottom,0px)]">
              {options.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value);
                    close();
                  }}
                  className={clsx(
                    "w-full flex items-center justify-between px-4 min-h-[48px] text-left active:bg-bg-secondary transition-colors",
                    option.value === value && "bg-bg-active"
                  )}
                >
                  <div className="py-3">
                    <div className="text-base font-medium text-fg-primary">
                      {option.label}
                    </div>
                    {option.description && (
                      <div className="text-sm text-fg-tertiary">
                        {option.description}
                      </div>
                    )}
                  </div>
                  {option.value === value && (
                    <Check className="w-5 h-5 text-fg-brand-primary shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {(hint || error) && (
        <p
          className={clsx(
            "text-sm",
            error ? "text-fg-error-primary" : "text-fg-tertiary"
          )}
        >
          {error || hint}
        </p>
      )}
    </div>
  );
}

export { Select };
export type { SelectProps, SelectOption };
