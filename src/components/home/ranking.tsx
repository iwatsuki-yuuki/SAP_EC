import { popularProducts } from "@/lib/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductCard } from "@/components/product/product-card";

export function Ranking() {
  const items = popularProducts().slice(0, 5);

  return (
    <section className="py-14 sm:py-16">
      <Container>
        <SectionHeading
          kicker="RANKING"
          title="いま売れている家電ランキング"
          description="サイト全体で人気の家電トップ5。迷ったらここから。"
          action={{ label: "すべての商品を見る", href: "/products" }}
        />
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((p, i) => (
            <ProductCard key={p.id} product={p} rank={i + 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
