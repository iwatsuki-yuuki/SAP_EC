import Link from "next/link";
import { ArrowRight, Maximize2, MessagesSquare, ShieldCheck, Timer, Volume2, Zap } from "lucide-react";
import { familyProducts } from "@/lib/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

const merits = [
  { icon: Maximize2, label: "大容量" },
  { icon: Zap, label: "省エネ" },
  { icon: Timer, label: "時短" },
  { icon: Volume2, label: "静音" },
  { icon: ShieldCheck, label: "安全設計" },
];

export function FamilyFeature() {
  const items = familyProducts().slice(0, 4);

  return (
    <section className="bg-accent-soft py-14 sm:py-16">
      <Container>
        <SectionHeading
          kicker="FAMILY"
          title="家族みんなの暮らしに、ちょうどいい。"
          description="大容量・省エネ・時短・静音・安全設計。子育て家庭にも共働き家庭にもうれしい家電を集めました。"
          action={{ label: "ファミリー向けをすべて見る", href: "/products?scene=family" }}
        />

        <div className="mt-6 flex flex-wrap gap-2">
          {merits.map((m) => (
            <span
              key={m.label}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-sm font-semibold text-accent-dark shadow-sm ring-1 ring-accent/15"
            >
              <m.icon size={16} />
              {m.label}
            </span>
          ))}
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        {/* 家電診断への導線（今後拡張） */}
        <Link
          href="/products?scene=family"
          className="group mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl bg-navy p-6 text-white sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/15 text-gold">
              <MessagesSquare size={24} />
            </span>
            <div>
              <p className="text-lg font-bold">家族構成から、おすすめ家電を診断</p>
              <p className="mt-1 text-sm text-white/75">
                人数・予算・置き場所に答えるだけ。ぴったりの一台をご提案します。
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-white transition-transform group-hover:translate-x-1">
            診断をはじめる
            <ArrowRight size={18} />
          </span>
        </Link>
      </Container>
    </section>
  );
}
