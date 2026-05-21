import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  size = 14,
  className,
}: {
  value: number;
  count?: number;
  size?: number;
  className?: string;
}) {
  const rounded = Math.round(value);
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex" aria-label={`評価 ${value} / 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={cn(
              i < rounded ? "fill-gold text-gold" : "fill-ink/10 text-ink/10",
            )}
            strokeWidth={0}
          />
        ))}
      </div>
      <span className="font-num text-sm font-semibold text-ink">{value.toFixed(1)}</span>
      {count !== undefined && <span className="text-xs text-muted">({count})</span>}
    </div>
  );
}
