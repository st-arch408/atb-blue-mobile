"use client";

import { useEffect } from "react";
import clsx from "clsx";
import { X } from "lucide-react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}

function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "md",
  className,
}: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-gray-900/70"
        onClick={onClose}
      />

      {/* Bottom sheet modal */}
      <div
        className={clsx(
          "relative w-full bg-bg-primary rounded-t-2xl shadow-xl max-h-[90vh] overflow-auto transition-transform duration-300",
          className
        )}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1 sticky top-0 bg-bg-primary z-10">
          <div className="w-12 h-1 rounded-full bg-gray-300" />
        </div>

        {/* Header */}
        {(title || description) && (
          <div className="flex items-start justify-between px-4 pt-2 pb-0">
            <div>
              {title && (
                <h2 className="text-lg font-semibold text-fg-primary font-display">
                  {title}
                </h2>
              )}
              {description && (
                <p className="mt-1 text-sm text-fg-tertiary">{description}</p>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 text-fg-quaternary active:text-fg-secondary transition-colors rounded-lg active:bg-bg-secondary min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Content */}
        <div className="px-4 pb-[calc(16px+env(safe-area-inset-bottom,0px))] pt-4">
          {children}
        </div>
      </div>
    </div>
  );
}

export { Modal };
export type { ModalProps };
