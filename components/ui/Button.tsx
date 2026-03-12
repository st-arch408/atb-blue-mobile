import { forwardRef } from "react";
import clsx from "clsx";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "link-color"
  | "link-gray";
type ButtonSize = "sm" | "md" | "lg" | "xl" | "2xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  destructive?: boolean;
  iconOnly?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-bg-brand-primary text-fg-white border border-bg-brand-primary active:bg-bg-brand-secondary shadow-[0_2px_8px_rgba(0,75,234,0.3)]",
  secondary:
    "bg-bg-primary text-fg-secondary border border-border-primary active:bg-bg-secondary shadow-xs",
  tertiary:
    "bg-transparent text-fg-secondary active:bg-bg-secondary border border-transparent",
  "link-color":
    "bg-transparent text-fg-brand-primary active:text-fg-brand-secondary border-none p-0",
  "link-gray":
    "bg-transparent text-fg-secondary active:text-fg-primary border-none p-0",
};

const destructiveVariantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-bg-error-primary text-fg-white border border-bg-error-primary active:bg-error-700 shadow-xs",
  secondary:
    "bg-bg-primary text-fg-error-primary border border-border-error active:bg-bg-error-subtle shadow-xs",
  tertiary:
    "bg-transparent text-fg-error-primary active:bg-bg-error-subtle border border-transparent",
  "link-color":
    "bg-transparent text-fg-error-primary active:text-error-700 border-none p-0",
  "link-gray":
    "bg-transparent text-fg-error-primary active:text-error-700 border-none p-0",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "text-sm px-3 py-2 gap-1 rounded-lg min-h-[44px]",
  md: "text-sm px-3.5 py-2.5 gap-1.5 rounded-lg min-h-[44px]",
  lg: "text-md px-4 py-2.5 gap-1.5 rounded-lg",
  xl: "text-md px-[18px] py-3 gap-1.5 rounded-xl",
  "2xl": "text-lg px-[22px] py-4 gap-2.5 rounded-xl",
};

const iconOnlySizeClasses: Record<ButtonSize, string> = {
  sm: "p-2 rounded-lg min-w-[44px] min-h-[44px]",
  md: "p-2.5 rounded-lg min-w-[44px] min-h-[44px]",
  lg: "p-3 rounded-lg",
  xl: "p-3.5 rounded-xl",
  "2xl": "p-4 rounded-xl",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      destructive = false,
      iconOnly = false,
      leftIcon,
      rightIcon,
      className,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const classes = destructive
      ? destructiveVariantClasses[variant]
      : variantClasses[variant];

    return (
      <button
        ref={ref}
        className={clsx(
          "inline-flex items-center justify-center font-semibold transition-all duration-150 ease-in-out focus:outline-none focus:shadow-focus-ring",
          "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
          classes,
          iconOnly ? iconOnlySizeClasses[size] : sizeClasses[size],
          className
        )}
        disabled={disabled}
        {...props}
      >
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        {children}
        {rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";
export { Button };
export type { ButtonProps };
