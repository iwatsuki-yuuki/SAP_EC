import Link from "next/link";
import { categories } from "@/lib/data/categories";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";

export function CategoryStrip() {
  return (
    <section className="border-b border-line bg-white py-6">
      <Container>
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/products?category=${c.id}`}
              className="group flex flex-col items-center gap-2 rounded-xl px-2 py-3 text-center transition-colors hover:bg-paper"
            >
              <span
                className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-sm transition-transform group-hover:-translate-y-0.5"
                style={{ backgroundColor: c.hue }}
              >
                <Icon name={c.icon} size={24} />
              </span>
              <span className="text-xs font-semibold text-ink">{c.name}</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
