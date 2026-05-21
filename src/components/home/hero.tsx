import Link from "next/link";
import { ArrowRight, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { campaigns, promoBanners } from "@/lib/data/content";
import { getProduct } from "@/lib/data/products";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";
import { ProductImage } from "@/components/product/product-image";
import { cn } from "@/lib/utils";

const toneClass: Record<string, string> = {
  accent: "bg-accent-soft text-accent-dark",
  gold: "bg-gold-soft text-gold",
  eco: "bg-eco-soft text-eco",
};

export function Hero() {
  const campaign = campaigns[0];
  const collage = [
    getProduct("a-washer-drum-12"),
    getProduct("a-fridge-500"),
    getProduct("a-oven-range"),
  ];

  return (
    <section className="bg-brand-mesh text-white">
      <Container className="grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        {/* テキスト */}
        <div className="max-w-xl">
          <span
            className="animate-rise inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold tracking-wide text-white ring-1 ring-white/20"
            style={{ animationDelay: "40ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {campaign.eyebrow}
            {campaign.badge && <span className="text-gold">／ {campaign.badge}</span>}
          </span>

          <h1
            className="animate-rise mt-5 text-4xl font-extrabold leading-[1.15] tracking-tight text-balance sm:text-5xl"
            style={{ animationDelay: "120ms" }}
          >
            家族の暮らしに合う家電が、
            <span className="text-gold">すぐ見つかる。</span>
          </h1>

          <p
            className="animate-rise mt-5 text-base leading-relaxed text-white/80 sm:text-lg"
            style={{ animationDelay: "200ms" }}
          >
            {campaign.subtitle}
            <br className="hidden sm:block" />
            店舗品質の家電選びと、安心の長期保証をオンラインでも。
          </p>

          <div className="animate-rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: "280ms" }}>
            <Link href={campaign.href} className={cn(buttonVariants({ variant: "accent", size: "lg" }))}>
              {campaign.cta}
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/products?brand=own"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-white text-brand hover:bg-white/90",
              )}
            >
              A社ブランドを見る
            </Link>
          </div>

          <ul
            className="animate-rise mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-white/85"
            style={{ animationDelay: "360ms" }}
          >
            <li className="flex items-center gap-2"><Truck size={18} className="text-gold" />配送・設置までおまかせ</li>
            <li className="flex items-center gap-2"><ShieldCheck size={18} className="text-gold" />会員は保証＋2年</li>
            <li className="flex items-center gap-2"><PackageCheck size={18} className="text-gold" />古い家電の引き取り</li>
          </ul>
        </div>

        {/* 商品コラージュ */}
        <div className="animate-rise relative hidden h-[420px] lg:block" style={{ animationDelay: "260ms" }}>
          <FloatCard product={collage[0]} className="left-2 top-4 h-64 w-52 rotate-[-5deg]" label="人気No.1" />
          <FloatCard product={collage[1]} className="right-0 top-0 h-72 w-56 rotate-[4deg]" label="大容量501L" />
          <FloatCard product={collage[2]} className="bottom-0 left-24 h-56 w-52 rotate-[2deg]" label="時短調理" />
        </div>
      </Container>

      {/* サブバナー */}
      <Container className="grid gap-3 pb-12 sm:grid-cols-3">
        {promoBanners.map((b) => (
          <div
            key={b.id}
            className="flex items-center gap-3 rounded-2xl bg-white/95 p-4 text-ink shadow-card backdrop-blur"
          >
            <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-xl text-sm font-bold", toneClass[b.tone])}>
              {b.tone === "gold" ? "+2年" : b.tone === "eco" ? "省エネ" : "夏"}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold">{b.title}</p>
              <p className="truncate text-xs text-muted">{b.text}</p>
            </div>
          </div>
        ))}
      </Container>
    </section>
  );
}

function FloatCard({
  product,
  className,
  label,
}: {
  product: ReturnType<typeof getProduct>;
  className?: string;
  label: string;
}) {
  if (!product) return null;
  return (
    <div
      className={cn(
        "absolute overflow-hidden rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/5",
        className,
      )}
    >
      <ProductImage category={product.category} brand={product.brand} className="h-full w-full rounded-xl" iconSize={64} />
      <span className="absolute bottom-3 left-3 rounded-full bg-navy/90 px-2.5 py-1 text-xs font-bold text-white">
        {label}
      </span>
    </div>
  );
}
