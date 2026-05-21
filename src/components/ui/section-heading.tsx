import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  description,
  action,
  align = "left",
  className,
}: {
  kicker?: string;
  title: string;
  description?: string;
  action?: { label: string; href: string };
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        align === "center" && "items-center text-center",
        action && "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className={cn("flex flex-col gap-2", align === "center" && "items-center")}>
        {kicker && (
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-brand">
            <span className="h-px w-6 bg-brand" />
            {kicker}
          </span>
        )}
        <h2 className="text-2xl font-bold text-ink sm:text-3xl text-balance">{title}</h2>
        {description && <p className="max-w-2xl text-[15px] leading-relaxed text-muted">{description}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand hover:text-brand-dark"
        >
          {action.label}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
