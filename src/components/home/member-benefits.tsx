import { Check, Crown } from "lucide-react";
import { memberPlans } from "@/lib/data/members";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { cn, formatPrice } from "@/lib/utils";

export function MemberBenefits() {
  return (
    <section id="member" className="scroll-mt-28 py-14 sm:py-16">
      <Container>
        <SectionHeading
          kicker="MEMBERSHIP"
          title="会員になると、もっとおトク。"
          description="会員情報を保存すれば次回の購入もスムーズ。よく買う家族にはプレミアム会員がおすすめです。"
          align="center"
        />

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          {memberPlans.map((plan) => {
            const isPaid = plan.id === "paid";
            return (
              <div
                key={plan.id}
                className={cn(
                  "relative flex flex-col rounded-3xl border bg-white p-7 shadow-card",
                  isPaid ? "border-brand ring-2 ring-brand/15" : "border-line",
                )}
              >
                {plan.recommended && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-white shadow">
                    <Crown size={14} />
                    いちばん人気
                  </span>
                )}

                <div className="flex items-center gap-2">
                  {isPaid && <Crown size={20} className="text-gold" />}
                  <h3 className="text-xl font-bold text-ink">{plan.name}</h3>
                </div>
                <p className="mt-1 text-sm text-muted">{plan.pitch}</p>

                <div className="mt-5 flex items-end gap-1">
                  <span className="font-num text-4xl font-extrabold text-ink">
                    ¥{formatPrice(plan.price)}
                  </span>
                  <span className="mb-1 text-sm text-muted">{isPaid ? "／月（税込）" : "（無料）"}</span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-sm text-ink">
                      <span
                        className={cn(
                          "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full",
                          isPaid ? "bg-brand text-white" : "bg-eco-soft text-eco",
                        )}
                      >
                        <Check size={13} strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>

                <Button variant={isPaid ? "primary" : "outline"} size="md" className="mt-7 w-full">
                  {isPaid ? "プレミアム会員に登録" : "無料会員に登録"}
                </Button>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-muted">
          ※ 限定クーポンは今後提供予定です。保証＋2年はプレミアム会員特典です。
        </p>
      </Container>
    </section>
  );
}
