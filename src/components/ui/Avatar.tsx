import { cn } from "@/utils/cn";
import { initials } from "@/utils/id";

interface AvatarProps {
  name: string;
  color?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-14 text-lg",
};

export function Avatar({ name, color, size = "md", className }: AvatarProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold text-black ring-2 ring-[var(--color-bg)]",
        sizes[size],
        className
      )}
      style={{ background: color ?? "var(--color-accent)" }}
      title={name}
    >
      {initials(name)}
    </span>
  );
}

export function AvatarStack({
  users,
  max = 4,
}: {
  users: { name: string; avatarColor?: string }[];
  max?: number;
}) {
  const shown = users.slice(0, max);
  const rest = users.length - shown.length;
  return (
    <div className="flex items-center -space-x-2">
      {shown.map((u, i) => (
        <Avatar key={i} name={u.name} color={u.avatarColor} size="sm" />
      ))}
      {rest > 0 && (
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-[var(--color-surface-3)] text-xs font-medium text-[var(--color-muted)] ring-2 ring-[var(--color-bg)]">
          +{rest}
        </span>
      )}
    </div>
  );
}
