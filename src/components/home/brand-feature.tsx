import { ShieldCheck, Sparkles, Tag } from "lucide-react";
import { ownBrandProducts } from "@/lib/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

const points = [
  { icon: Tag, title: "高コスパ", text: "同等スペックでも他社よりお手頃な価格設定。" },
  { icon: Sparkles, title: "高評価・高機能", text: "ネットでも評判の品質。妥協のない使い心地。" },
  { icon: ShieldCheck, title: "長期保証つき", text: "自社対応の修理サポートと長期保証で安心。" },
];

export function BrandFeature() {
  const items = ownBrandProducts().slice(0, 4);

  return (
    <section className="py-14 sm:py-16">
      <Container>
        <div className="overflow-hidden rounded-3xl bg-brand-mesh px-6 py-10 text-white sm:px-10">
          <div className="flex flex-col gap-2">
            <span className="inline-flex items-center gap-2 text-sm font-bold tracking-wide text-gold">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-white font-num text-sm font-extrabold text-brand">A</span>
              A社ブランド
            </span>
            <h2 className="max-w-2xl text-2xl font-bold text-balance sm:text-3xl">
              A社ブランドだから、<span className="text-gold">お得で、安心。</span>
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-white/80">
              冷蔵庫から洗濯機・パソコンまで、A社が自ら手がける家電。価格・品質・保証のバランスで、まず見てほしいシリーズです。
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {points.map((p) => (
              <div key={p.title} className="flex items-start gap-3 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold/20 text-gold">
                  <p.icon size={20} />
                </span>
                <div>
                  <p className="text-sm font-bold">{p.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-white/75">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <SectionHeading
          className="mt-10"
          title="A社ブランドの人気家電"
          action={{ label: "A社ブランドをすべて見る", href: "/products?brand=own" }}
        />
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
