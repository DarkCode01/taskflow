import { cn } from "@/utils/cn";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  padded?: boolean;
}

export function Card({
  className,
  hover,
  padded = true,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-3xl border-2 border-[var(--color-border)] bg-[var(--color-surface)]",
        padded && "p-6",
        hover &&
          "transition-all duration-200 ease-out hover:-translate-x-1 hover:-translate-y-1 hover:border-[var(--color-border-brutal)] hover:shadow-[6px_6px_0_0_#2c2c2c]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
