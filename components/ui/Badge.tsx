import clsx from "clsx";

type BadgeColor =
  | "gray"
  | "brand"
  | "success"
  | "error"
  | "warning"
  | "blue-light";
type BadgeSize = "sm" | "md" | "lg";

interface BadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
  size?: BadgeSize;
  dot?: boolean;
  className?: string;
}

const colorClasses: Record<BadgeColor, string> = {
  gray: "bg-gray-100 text-gray-700 border-gray-200",
  brand: "bg-brand-50 text-brand-700 border-brand-200",
  success: "bg-success-50 text-success-700 border-success-200",
  error: "bg-error-50 text-error-700 border-error-200",
  warning: "bg-warning-50 text-warning-700 border-warning-200",
  "blue-light": "bg-brand-25 text-brand-600 border-brand-100",
};

const dotColorClasses: Record<BadgeColor, string> = {
  gray: "bg-gray-500",
  brand: "bg-brand-500",
  success: "bg-success-500",
  error: "bg-error-500",
  warning: "bg-warning-500",
  "blue-light": "bg-brand-500",
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: "text-xs px-2.5 py-0.5",
  md: "text-xs px-2.5 py-0.5",
  lg: "text-sm px-3 py-1",
};

function Badge({
  children,
  color = "gray",
  size = "sm",
  dot = false,
  className,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 font-medium rounded-full border",
        colorClasses[color],
        sizeClasses[size],
        className
      )}
    >
      {dot && (
        <span
          className={clsx("w-1.5 h-1.5 rounded-full", dotColorClasses[color])}
        />
      )}
      {children}
    </span>
  );
}

export { Badge };
export type { BadgeProps, BadgeColor };
