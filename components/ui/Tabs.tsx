"use client";

import clsx from "clsx";

interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  variant?: "underline" | "pill";
  className?: string;
}

function Tabs({
  tabs,
  activeTab,
  onTabChange,
  variant = "underline",
  className,
}: TabsProps) {
  if (variant === "pill") {
    return (
      <div
        className={clsx(
          "inline-flex items-center gap-1 p-1 bg-bg-secondary rounded-lg overflow-x-auto scrollbar-hide",
          className
        )}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={clsx(
              "px-3 py-1.5 text-sm font-medium rounded-md transition-colors whitespace-nowrap min-h-[44px]",
              activeTab === tab.id
                ? "bg-bg-primary text-fg-primary shadow-xs"
                : "text-fg-tertiary active:text-fg-secondary"
            )}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className="ml-1.5 text-fg-quaternary">{tab.count}</span>
            )}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      className={clsx(
        "flex border-b border-border-secondary overflow-x-auto scrollbar-hide -webkit-overflow-scrolling-touch",
        className
      )}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={clsx(
            "px-4 py-3 text-sm font-semibold transition-colors border-b-2 -mb-px whitespace-nowrap min-h-[44px]",
            activeTab === tab.id
              ? "text-fg-brand-primary border-fg-brand-primary"
              : "text-fg-tertiary border-transparent active:text-fg-secondary"
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span
              className={clsx(
                "ml-2 px-2 py-0.5 text-xs font-medium rounded-full",
                activeTab === tab.id
                  ? "bg-brand-50 text-brand-700"
                  : "bg-gray-100 text-gray-700"
              )}
            >
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export { Tabs };
export type { TabsProps, Tab };
