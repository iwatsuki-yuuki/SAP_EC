import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { scenes } from "@/lib/data/categories";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export function SceneNav() {
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <SectionHeading
          kicker="LIFESTYLE"
          title="暮らしから家電を探す"
          description="カテゴリだけでなく、生活シーンから選べます。家電に詳しくなくても、自分にぴったりの一台へ。"
        />
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {scenes.map((s) => (
            <Link
              key={s.id}
              href={`/products?scene=${s.id}`}
              className={cn(
                "group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br p-5 text-white shadow-card transition-transform duration-300 hover:-translate-y-1",
                s.gradient,
                s.id === "bundle" && "col-span-2 sm:col-span-1",
              )}
            >
              <div className="absolute -right-6 -top-6 opacity-20 transition-transform duration-500 group-hover:scale-110">
                <Icon name={s.icon} size={96} strokeWidth={1.2} />
              </div>
              <Icon name={s.icon} size={28} className="relative" strokeWidth={2} />
              <div className="relative mt-8">
                <p className="text-base font-bold">{s.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-white/80">{s.tagline}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold">
                  見る
                  <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
