"use client";

import { forwardRef, useId } from "react";
import { cn } from "@/utils/cn";

interface FieldProps {
  label?: string;
  error?: string | null;
  hint?: string;
}

interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    FieldProps {}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[var(--color-muted)]"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            "h-12 rounded-xl border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-2)] px-4 text-[15px] text-white placeholder:text-[var(--color-faint)] transition-all duration-200 focus:border-[var(--color-accent)] focus:outline-none focus:shadow-[4px_4px_0_0_var(--color-accent)]",
            error && "border-[var(--color-danger)] focus:ring-[var(--color-danger)]/30",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="text-sm text-[var(--color-danger)]">{error}</p>
        ) : hint ? (
          <p className="text-sm text-[var(--color-faint)]">{hint}</p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = "Input";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    FieldProps {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[var(--color-muted)]"
          >
            {label}
          </label>
        )}
        <textarea
          id={inputId}
          ref={ref}
          className={cn(
            "min-h-24 rounded-xl border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-2)] p-4 text-[15px] text-white placeholder:text-[var(--color-faint)] transition-all duration-200 focus:border-[var(--color-accent)] focus:outline-none focus:shadow-[4px_4px_0_0_var(--color-accent)]",
            error && "border-[var(--color-danger)]",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="text-sm text-[var(--color-danger)]">{error}</p>
        ) : hint ? (
          <p className="text-sm text-[var(--color-faint)]">{hint}</p>
        ) : null}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement>,
    FieldProps {}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, id, children, ...props }, ref) => {
    const autoId = useId();
    const inputId = id ?? autoId;
    return (
      <div className="flex flex-col gap-2">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[var(--color-muted)]"
          >
            {label}
          </label>
        )}
        <select
          id={inputId}
          ref={ref}
          className={cn(
            "h-12 appearance-none rounded-xl border-2 border-[var(--color-border-strong)] bg-[var(--color-surface-2)] px-4 text-[15px] text-white transition-all duration-200 focus:border-[var(--color-accent)] focus:outline-none focus:shadow-[4px_4px_0_0_var(--color-accent)]",
            className
          )}
          {...props}
        >
          {children}
        </select>
        {error && <p className="text-sm text-[var(--color-danger)]">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";
