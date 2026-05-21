import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ChevronRight, GitCompare, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import {
  getProduct,
  products,
  relatedProducts,
  similarOwnBrand,
} from "@/lib/data/products";
import { categoryMap } from "@/lib/data/categories";
import { discountRate, formatPrice } from "@/lib/utils";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductImage } from "@/components/product/product-image";
import { ProductCard } from "@/components/product/product-card";
import { AddToCart } from "@/components/product/add-to-cart";
import { WishlistButton } from "@/components/product/wishlist-button";
import { SpecTable } from "@/components/product/spec-table";
import { ReviewList } from "@/components/product/review-list";
import { BundleSuggest } from "@/components/product/bundle-suggest";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  return {
    title: product ? `${product.name}｜A社デンキ ONLINE STORE` : "商品が見つかりません",
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const cat = categoryMap[product.category];
  const off = discountRate(product.price, product.listPrice);
  const soldOut = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;
  const similar = similarOwnBrand(product);
  const related = relatedProducts(product);

  return (
    <Container className="py-8">
      {/* パンくず */}
      <nav className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
        <Link href="/" className="hover:text-brand">ホーム</Link>
        <ChevronRight size={13} />
        <Link href={`/products?category=${product.category}`} className="hover:text-brand">{cat?.name}</Link>
        <ChevronRight size={13} />
        <span className="line-clamp-1 text-ink">{product.name}</span>
      </nav>

      {/* 上部：画像 + 情報 */}
      <div className="mt-5 grid gap-8 lg:grid-cols-2">
        {/* ギャラリー */}
        <div>
          <ProductImage
            category={product.category}
            brand={product.brand}
            className="aspect-[4/3] w-full rounded-3xl"
            iconSize={120}
          />
          <div className="mt-3 grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductImage
                key={i}
                category={product.category}
                className="aspect-square w-full rounded-xl opacity-90 ring-1 ring-line"
                iconSize={28}
              />
            ))}
          </div>
        </div>

        {/* 情報 */}
        <div>
          <div className="flex flex-wrap gap-1.5">
            {product.brand === "own" ? (
              <Badge variant="brand">A社ブランド</Badge>
            ) : (
              <Badge variant="neutral">{product.maker}</Badge>
            )}
            {product.tags.includes("family") && <Badge variant="family">ファミリー向け</Badge>}
            {product.tags.includes("eco") && (
              <Badge variant="eco" icon="Leaf">省エネ</Badge>
            )}
            {off && <Badge variant="sale">{off}% OFF</Badge>}
          </div>

          <p className="mt-3 text-sm text-muted">{cat?.name}</p>
          <h1 className="mt-1 text-2xl font-bold leading-snug text-ink sm:text-3xl">{product.name}</h1>

          <div className="mt-3">
            <Rating value={product.rating} count={product.reviewCount} size={16} />
          </div>

          {/* 訴求ポイント */}
          <ul className="mt-5 space-y-2">
            {product.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-ink">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand">
                  <Check size={13} strokeWidth={3} />
                </span>
                {h}
              </li>
            ))}
          </ul>

          {/* 価格 */}
          <div className="mt-6 rounded-2xl border border-line bg-white p-5">
            {product.listPrice && (
              <p className="font-num text-sm text-muted line-through">
                通常 ¥{formatPrice(product.listPrice)}
              </p>
            )}
            <p className="font-num text-3xl font-extrabold text-ink">
              ¥{formatPrice(product.price)}
              <span className="ml-1 text-sm font-medium text-muted">税込</span>
            </p>

            <div className="mt-2 flex items-center gap-3 text-sm">
              {soldOut ? (
                <span className="font-bold text-muted">売り切れ</span>
              ) : lowStock ? (
                <span className="font-bold text-accent-dark">残りわずか（在庫{product.stock}点）</span>
              ) : (
                <span className="font-semibold text-eco">在庫あり</span>
              )}
            </div>

            {/* 会員特典 */}
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-gold-soft px-3.5 py-3 text-sm text-gold">
              <ShieldCheck size={18} className="mt-0.5 shrink-0" />
              <p>
                <Link href="/#member" className="font-bold underline-offset-2 hover:underline">プレミアム会員</Link>
                なら<strong>送料無料・ポイント5倍・保証＋2年</strong>。
              </p>
            </div>

            {/* アクション */}
            <div className="mt-5 flex items-center gap-3">
              <div className="flex-1">
                <AddToCart size="lg" block disabled={soldOut} label={soldOut ? "売り切れ" : "カートに追加"} />
              </div>
              <WishlistButton />
            </div>
            <Link
              href={`/products?category=${product.category}`}
              className={cn(buttonVariants({ variant: "outline", size: "md" }), "mt-3 w-full")}
            >
              <GitCompare size={18} />
              同じカテゴリの商品と比較する
            </Link>
          </div>

          {/* 配送・保証クイックファクト */}
          <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
            {[
              { icon: Truck, label: "配送・設置", sub: "おまかせ対応" },
              { icon: ShieldCheck, label: `保証${product.warrantyYears}年〜`, sub: "会員+2年" },
              { icon: RotateCcw, label: "返品・交換", sub: "初期不良対応" },
            ].map((f) => (
              <div key={f.label} className="rounded-xl border border-line bg-white px-2 py-3">
                <f.icon size={20} className="mx-auto text-brand" />
                <p className="mt-1.5 font-bold text-ink">{f.label}</p>
                <p className="text-muted">{f.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 商品説明 */}
      <section className="mt-14 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          <h2 className="text-xl font-bold text-ink">商品の説明</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{product.description}</p>

          <h2 className="mt-8 text-xl font-bold text-ink">仕様・スペック</h2>
          <div className="mt-3">
            <SpecTable specs={product.specs} />
          </div>
        </div>

        {/* 保証・サポート */}
        <aside className="lg:h-fit lg:sticky lg:top-32">
          <div className="rounded-2xl border border-line bg-white p-5">
            <h3 className="flex items-center gap-2 text-base font-bold text-ink">
              <ShieldCheck size={18} className="text-brand" />
              保証・サポート
            </h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <p className="font-semibold text-ink">長期保証</p>
                <p className="mt-0.5 text-muted">
                  メーカー保証{product.warrantyYears}年。プレミアム会員はさらに+2年、修理もA社が対応します。
                </p>
              </li>
              <li>
                <p className="font-semibold text-ink">配送・設置サービス</p>
                <p className="mt-0.5 text-muted">大型家電は設置・古い家電の引き取りまで対応します。</p>
              </li>
              <li>
                <p className="font-semibold text-ink">返品・交換</p>
                <p className="mt-0.5 text-muted">到着後の初期不良は無償対応。条件はわかりやすくご案内します。</p>
              </li>
            </ul>
          </div>
        </aside>
      </section>

      {/* セット購入提案 */}
      <div className="mt-14">
        <BundleSuggest product={product} />
      </div>

      {/* 類似する自社ブランド商品 */}
      {similar.length > 0 && (
        <section className="mt-14">
          <SectionHeading
            kicker="A社ブランド"
            title={product.brand === "own" ? "あわせて検討したいA社ブランド" : "A社ブランドならこちらもおすすめ"}
            description="同じ用途で、価格・保証で選びやすい自社ブランド商品です。"
          />
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* レビュー */}
      <section className="mt-14">
        <SectionHeading title="レビュー・評価" />
        <div className="mt-6">
          <ReviewList reviews={product.reviews} rating={product.rating} count={product.reviewCount} />
        </div>
      </section>

      {/* 関連商品 */}
      {related.length > 0 && (
        <section className="mt-14">
          <SectionHeading title="この商品とよく一緒に見られています" />
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
