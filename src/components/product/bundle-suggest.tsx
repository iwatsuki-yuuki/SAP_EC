import Link from "next/link";
import { Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { bundles } from "@/lib/data/content";
import { getProducts } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ProductImage } from "@/components/product/product-image";
import { AddToCart } from "@/components/product/add-to-cart";

export function BundleSuggest({ product }: { product: Product }) {
  const bundle =
    bundles.find((b) => b.productIds.includes(product.id)) ??
    bundles.find((b) => product.scenes.includes(b.scene));
  if (!bundle) return null;

  const items = getProducts(bundle.productIds);
  if (items.length < 2) return null;

  const total = items.reduce((sum, p) => sum + p.price, 0);
  const setPrice = total - bundle.discount;

  return (
    <section className="rounded-3xl border border-brand-100 bg-brand-50 p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="brand" icon="PackagePlus">
          セットでおトク
        </Badge>
        <h2 className="text-xl font-bold text-ink">{bundle.name}</h2>
      </div>
      <p className="mt-2 text-sm text-muted">{bundle.description}</p>

      <div className="mt-6 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
        {/* 商品の並び（＋でつなぐ） */}
        <div className="flex flex-1 flex-wrap items-center gap-2">
          {items.map((p, i) => (
            <div key={p.id} className="flex items-center gap-2">
              {i > 0 && <Plus size={18} className="text-brand" />}
              <Link href={`/products/${p.id}`} className="group w-28 shrink-0">
                <ProductImage
                  category={p.category}
                  brand={p.brand}
                  className="aspect-square w-full rounded-xl"
                  iconSize={36}
                />
                <p className="mt-1.5 line-clamp-2 text-xs font-semibold leading-snug text-ink group-hover:text-brand">
                  {p.name}
                </p>
              </Link>
            </div>
          ))}
        </div>

        {/* 価格と追加 */}
        <div className="rounded-2xl bg-white p-5 lg:w-64">
          <p className="font-num text-sm text-muted line-through">通常 ¥{formatPrice(total)}</p>
          <p className="font-num text-2xl font-extrabold text-ink">
            ¥{formatPrice(setPrice)}
            <span className="ml-1 text-xs font-medium text-muted">税込</span>
          </p>
          <p className="mt-1 text-sm font-bold text-accent-dark">
            セットで ¥{formatPrice(bundle.discount)} おトク
          </p>
          <AddToCart block size="md" label="セットをカートに追加" />
        </div>
      </div>
    </section>
  );
}
