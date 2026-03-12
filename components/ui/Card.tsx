import clsx from "clsx";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
  shadow?: "none" | "xs" | "sm" | "md" | "lg";
  border?: boolean;
  hover?: boolean;
}

function Card({
  padding = "md",
  shadow = "sm",
  border = true,
  hover = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={clsx(
        "rounded-xl bg-bg-primary w-full",
        border && "border border-border-secondary",
        shadow !== "none" && `shadow-${shadow}`,
        hover &&
          "transition-all duration-150 ease-in-out cursor-pointer active:bg-bg-active",
        padding === "sm" && "p-3",
        padding === "md" && "p-4",
        padding === "lg" && "p-6",
        padding === "none" && "p-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Card };
export type { CardProps };
