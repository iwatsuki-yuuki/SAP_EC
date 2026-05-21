import { supportPoints } from "@/lib/data/content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Icon } from "@/components/ui/icon";

export function SupportSection() {
  return (
    <section className="py-14 sm:py-16">
      <Container>
        <div className="rounded-3xl border border-line bg-white p-6 shadow-card sm:p-10">
          <SectionHeading
            kicker="WHY A社"
            title="A社で買う、4つの安心。"
            description="他社サイトで調べて、そのまま他社で買ってしまう——そんな「もったいない」をなくします。A社の強みは、買ったあとにも続きます。"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {supportPoints.map((p) => (
              <div
                key={p.title}
                className="group rounded-2xl bg-paper p-5 transition-colors hover:bg-brand-50"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-sm shadow-brand/30">
                  <Icon name={p.icon} size={24} />
                </span>
                <p className="mt-4 text-base font-bold text-ink">{p.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
