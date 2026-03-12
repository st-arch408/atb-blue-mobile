import { forwardRef } from "react";
import clsx from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leadingText?: string;
  trailingElement?: React.ReactNode;
  inputSize?: "sm" | "md";
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hint,
      error,
      leadingText,
      trailingElement,
      inputSize = "md",
      className,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-fg-secondary"
          >
            {label}
          </label>
        )}
        <div
          className={clsx(
            "flex items-center border rounded-lg bg-bg-primary transition-colors overflow-hidden",
            error
              ? "border-border-error focus-within:shadow-focus-ring-error"
              : "border-border-primary focus-within:border-border-brand focus-within:shadow-focus-ring",
            "h-11"
          )}
        >
          {leadingText && (
            <span className="px-3 text-base text-fg-tertiary border-r border-border-primary bg-bg-secondary shrink-0 flex items-center h-full">
              {leadingText}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={clsx(
              "flex-1 h-full bg-transparent text-fg-primary placeholder:text-fg-quaternary focus:outline-none text-base px-3.5",
              className
            )}
            {...props}
          />
          {trailingElement && (
            <span className="pr-3 shrink-0 flex items-center">
              {trailingElement}
            </span>
          )}
        </div>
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
);

Input.displayName = "Input";
export { Input };
export type { InputProps };
