import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "outline" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white hover:bg-brand-dark shadow-sm shadow-brand/30",
  accent: "bg-accent text-white hover:bg-accent-dark shadow-sm shadow-accent/30",
  outline: "border border-line bg-white text-ink hover:border-brand hover:text-brand",
  ghost: "text-brand hover:bg-brand-50",
  dark: "bg-navy text-white hover:bg-navy/90",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3.5 text-sm gap-1.5",
  md: "h-11 px-5 text-[15px] gap-2",
  lg: "h-13 px-7 text-base gap-2.5",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
}: { variant?: Variant; size?: Size } = {}) {
  return cn(
    "inline-flex items-center justify-center rounded-full font-medium transition-all duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]",
    variants[variant],
    sizes[size],
  );
}

export function Button({
  variant,
  size,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
}) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
