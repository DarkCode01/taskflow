export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_RE.test(email.trim());
}

export function formatDate(iso: string | null): string {
  if (!iso) return "Sin fecha";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Sin fecha";
  return d.toLocaleDateString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function relativeDue(iso: string | null): {
  label: string;
  overdue: boolean;
} {
  if (!iso) return { label: "Sin fecha", overdue: false };
  const d = new Date(iso);
  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );
  const diffDays = Math.round(
    (d.getTime() - startOfToday.getTime()) / 86400000
  );
  if (diffDays < 0) return { label: `Vencida`, overdue: true };
  if (diffDays === 0) return { label: "Hoy", overdue: false };
  if (diffDays === 1) return { label: "Mañana", overdue: false };
  if (diffDays < 7) return { label: `En ${diffDays} días`, overdue: false };
  return { label: formatDate(iso), overdue: false };
}
