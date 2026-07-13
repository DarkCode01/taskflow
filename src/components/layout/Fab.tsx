"use client";

import { cn } from "@/utils/cn";
import { IconPlus } from "@/components/ui/icons";

export function Fab({
  onClick,
  label = "Nueva tarea",
  className,
}: {
  onClick: () => void;
  label?: string;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className={cn(
        "group fixed bottom-6 right-6 z-40 flex h-14 items-center gap-2 rounded-2xl border-2 border-black bg-[var(--color-accent)] px-5 font-bold text-black shadow-[5px_5px_0_0_#000] transition-all duration-200 ease-out hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[var(--color-accent-dim)] hover:shadow-[7px_7px_0_0_#000] active:translate-x-0 active:translate-y-0 active:shadow-[2px_2px_0_0_#000] lg:bottom-8 lg:right-8",
        className
      )}
    >
      <IconPlus className="size-5" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
