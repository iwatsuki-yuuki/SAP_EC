import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/icon";

type BadgeVariant =
  | "brand"
  | "brandSoft"
  | "family"
  | "warranty"
  | "eco"
  | "sale"
  | "neutral"
  | "premium";

const variants: Record<BadgeVariant, string> = {
  brand: "bg-brand text-white",
  brandSoft: "bg-brand-50 text-brand-dark ring-1 ring-brand-100",
  family: "bg-accent-soft text-accent-dark ring-1 ring-accent/20",
  warranty: "bg-gold-soft text-gold ring-1 ring-gold/25",
  eco: "bg-eco-soft text-eco ring-1 ring-eco/20",
  sale: "bg-accent text-white",
  neutral: "bg-ink/5 text-muted ring-1 ring-ink/5",
  premium: "bg-navy text-white",
};

export function Badge({
  variant = "neutral",
  icon,
  className,
  children,
}: {
  variant?: BadgeVariant;
  icon?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold leading-none whitespace-nowrap",
        variants[variant],
        className,
      )}
    >
      {icon && <Icon name={icon} size={13} strokeWidth={2.4} />}
      {children}
    </span>
  );
}
