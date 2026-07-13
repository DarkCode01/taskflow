"use client";

import type { Priority } from "@/types";
import { PRIORITY_LABELS } from "@/types";
import { SearchInput } from "@/components/ui/SearchInput";
import { cn } from "@/utils/cn";

export interface FiltersState {
  search: string;
  priority: Priority | "";
  tag: string;
}

export function TaskFilters({
  filters,
  onChange,
  tags,
}: {
  filters: FiltersState;
  onChange: (next: FiltersState) => void;
  tags: string[];
}) {
  const priorities = Object.keys(PRIORITY_LABELS) as Priority[];
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <SearchInput
        value={filters.search}
        onChange={(search) => onChange({ ...filters, search })}
        placeholder="Buscar tareas…"
        className="lg:w-72"
      />
      <div className="flex flex-wrap items-center gap-2">
        <Chip
          active={filters.priority === ""}
          onClick={() => onChange({ ...filters, priority: "" })}
        >
          Todas
        </Chip>
        {priorities.map((p) => (
          <Chip
            key={p}
            active={filters.priority === p}
            onClick={() => onChange({ ...filters, priority: p })}
          >
            {PRIORITY_LABELS[p]}
          </Chip>
        ))}
        {tags.length > 0 && (
          <select
            value={filters.tag}
            onChange={(e) => onChange({ ...filters, tag: e.target.value })}
            className="h-9 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-2)] px-3 text-sm text-white focus:border-[var(--color-accent)] focus:outline-none"
          >
            <option value="">Todas las etiquetas</option>
            {tags.map((t) => (
              <option key={t} value={t}>
                #{t}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "h-9 rounded-xl border-2 px-3.5 text-sm font-bold transition-all duration-200",
        active
          ? "border-black bg-[var(--color-accent)] text-black shadow-[3px_3px_0_0_#000]"
          : "border-[var(--color-border-strong)] bg-[var(--color-surface-2)] text-[var(--color-muted)] hover:text-white"
      )}
    >
      {children}
    </button>
  );
}
