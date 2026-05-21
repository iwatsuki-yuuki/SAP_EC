import { categoryMap } from "@/lib/data/categories";
import type { CategoryId } from "@/lib/types";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

/**
 * 商品画像のプレースホルダ。
 * モックのため実画像は使わず、カテゴリ基調色のグラデーション＋アイコンで表現する。
 */
export function ProductImage({
  category,
  brand,
  className,
  iconSize = 72,
}: {
  category: CategoryId;
  brand?: "own" | "other";
  className?: string;
  iconSize?: number;
}) {
  const cat = categoryMap[category];
  const hue = cat?.hue ?? "#2f6df6";

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      style={{
        backgroundImage: `radial-gradient(120% 120% at 15% 0%, ${hue}f2 0%, ${hue}cc 45%, #0a1f5c 130%)`,
      }}
    >
      {/* 装飾の同心円 */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-black/10" />
      <div className="absolute inset-0 grid place-items-center">
        <Icon name={cat?.icon ?? "Package"} size={iconSize} className="text-white/85" strokeWidth={1.4} />
      </div>
      {brand === "own" && (
        <span className="absolute left-3 top-3 grid h-7 w-7 place-items-center rounded-md bg-white/90 font-num text-sm font-extrabold text-brand shadow-sm">
          A
        </span>
      )}
    </div>
  );
}
