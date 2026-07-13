export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <span className="mb-4 inline-block rounded-md border-2 border-[var(--color-accent)] px-2.5 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[var(--color-accent)]">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display text-4xl text-white sm:text-6xl">{title}</h1>
        {description && (
          <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
