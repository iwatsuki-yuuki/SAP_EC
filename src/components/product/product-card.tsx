import Link from "next/link";
import { categoryMap } from "@/lib/data/categories";
import type { Product } from "@/lib/types";
import { cn, discountRate, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { ProductImage } from "@/components/product/product-image";
import { AddToCart } from "@/components/product/add-to-cart";

export function ProductCard({
  product,
  rank,
  compare,
}: {
  product: Product;
  /** ランキング表示用の順位（任意） */
  rank?: number;
  /** 比較選択（一覧ページのクライアント側から渡す） */
  compare?: { selected: boolean; onToggle: (id: string) => void; disabled?: boolean };
}) {
  const off = discountRate(product.price, product.listPrice);
  const soldOut = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-100 hover:shadow-lift">
      <Link href={`/products/${product.id}`} className="relative block">
        <ProductImage
          category={product.category}
          brand={product.brand}
          className="aspect-[4/3] w-full"
        />

        {/* 左上のセール／ランキング */}
        <div className="absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {rank !== undefined && (
            <span className="grid h-7 min-w-7 place-items-center rounded-full bg-navy px-1.5 font-num text-sm font-bold text-white shadow">
              {rank}
            </span>
          )}
        </div>

        {/* 右上のセール率 */}
        {off && !soldOut && (
          <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 font-num text-xs font-bold text-white shadow">
            {off}% OFF
          </span>
        )}

        {soldOut && (
          <div className="absolute inset-0 grid place-items-center bg-navy/55 backdrop-blur-[1px]">
            <span className="rounded-full bg-white/95 px-4 py-1.5 text-sm font-bold text-ink">
              売り切れ
            </span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        {/* ラベル */}
        <div className="flex flex-wrap gap-1.5">
          {product.brand === "own" ? (
            <Badge variant="brand">A社ブランド</Badge>
          ) : (
            <Badge variant="neutral">{product.maker}</Badge>
          )}
          {product.tags.includes("family") && <Badge variant="family">ファミリー向け</Badge>}
          {product.tags.includes("eco") && (
            <Badge variant="eco" icon="Leaf">
              省エネ
            </Badge>
          )}
        </div>

        <Link href={`/products/${product.id}`} className="block">
          <p className="mb-0.5 text-xs text-muted">{categoryMap[product.category]?.name}</p>
          <h3 className="line-clamp-2 text-[15px] font-bold leading-snug text-ink transition-colors group-hover:text-brand">
            {product.name}
          </h3>
        </Link>

        <Rating value={product.rating} count={product.reviewCount} />

        {/* 保証・在庫 */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <Badge variant="warranty" icon="ShieldCheck">
            保証{product.warrantyYears}年〜
          </Badge>
          {soldOut ? (
            <span className="font-semibold text-muted">在庫なし</span>
          ) : lowStock ? (
            <span className="font-semibold text-accent-dark">残りわずか</span>
          ) : (
            <span className="font-medium text-eco">在庫あり</span>
          )}
        </div>

        {/* 価格 */}
        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div>
            {product.listPrice && (
              <p className="font-num text-xs text-muted line-through">
                ¥{formatPrice(product.listPrice)}
              </p>
            )}
            <p className="font-num text-xl font-extrabold leading-none text-ink">
              ¥{formatPrice(product.price)}
              <span className="ml-0.5 text-xs font-medium text-muted">税込</span>
            </p>
          </div>
        </div>

        {/* アクション */}
        <div className="flex items-center gap-2 pt-1">
          <AddToCart block disabled={soldOut} label={soldOut ? "売り切れ" : "カートに追加"} />
          {compare && (
            <label
              className={cn(
                "flex h-9 cursor-pointer select-none items-center gap-1.5 rounded-full border px-3 text-xs font-semibold transition-colors",
                compare.selected
                  ? "border-brand bg-brand-50 text-brand-dark"
                  : "border-line text-muted hover:border-brand hover:text-brand",
                compare.disabled && !compare.selected && "cursor-not-allowed opacity-40",
              )}
            >
              <input
                type="checkbox"
                className="sr-only"
                checked={compare.selected}
                disabled={compare.disabled && !compare.selected}
                onChange={() => compare.onToggle(product.id)}
              />
              比較
            </label>
          )}
        </div>
      </div>
    </article>
  );
}
