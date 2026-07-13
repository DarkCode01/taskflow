"use client";

interface Bar {
  label: string;
  value: number;
  color?: string;
}

/** Lightweight dependency-free horizontal bar chart. */
export function BarChart({ data }: { data: Bar[] }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="flex flex-col gap-4">
      {data.map((d) => (
        <div key={d.label} className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[var(--color-muted)]">{d.label}</span>
            <span className="font-semibold tabular-nums text-white">
              {d.value}
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-[var(--color-surface-3)]">
            <div
              className="h-full rounded-full transition-[width] duration-700 ease-out"
              style={{
                width: `${(d.value / max) * 100}%`,
                background: d.color ?? "var(--color-accent)",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

interface Segment {
  label: string;
  value: number;
  color: string;
}

/** Stacked single-bar distribution with legend. */
export function DonutBar({ segments }: { segments: Segment[] }) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex h-3 overflow-hidden rounded-full bg-[var(--color-surface-3)]">
        {segments.map((s) => (
          <div
            key={s.label}
            style={{
              width: `${(s.value / total) * 100}%`,
              background: s.color,
            }}
            className="h-full transition-[width] duration-700 ease-out"
          />
        ))}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {segments.map((s) => (
          <div key={s.label} className="flex items-center gap-2 text-sm">
            <span
              className="size-2.5 rounded-full"
              style={{ background: s.color }}
            />
            <span className="text-[var(--color-muted)]">{s.label}</span>
            <span className="font-semibold tabular-nums text-white">
              {s.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
