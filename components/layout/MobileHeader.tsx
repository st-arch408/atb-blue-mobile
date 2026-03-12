"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import clsx from "clsx";

interface MobileHeaderProps {
  title: string;
  showBack?: boolean;
  backHref?: string;
  actions?: React.ReactNode;
  className?: string;
}

export function MobileHeader({
  title,
  showBack = false,
  backHref,
  actions,
  className,
}: MobileHeaderProps) {
  const router = useRouter();

  return (
    <header
      className={clsx(
        "sticky top-0 z-40 bg-bg-primary border-b border-border-secondary px-4 flex items-center justify-between h-14 shadow-xs",
        className
      )}
      style={{ paddingTop: "var(--safe-area-top, 0px)" }}
    >
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={() => (backHref ? router.push(backHref) : router.back())}
            className="w-9 h-9 rounded-lg border border-border-secondary bg-bg-primary flex items-center justify-center text-fg-tertiary transition-colors duration-150 active:bg-bg-tertiary min-w-[44px] min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}
        <h1 className="text-lg font-extrabold tracking-tight text-fg-primary truncate">
          {title}
        </h1>
      </div>

      {actions && (
        <div className="flex items-center gap-2 shrink-0">
          {actions}
        </div>
      )}
    </header>
  );
}
