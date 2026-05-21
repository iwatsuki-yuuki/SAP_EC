import { Star } from "lucide-react";
import type { Review } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { cn } from "@/lib/utils";

export function ReviewList({
  reviews,
  rating,
  count,
}: {
  reviews: Review[];
  rating: number;
  count: number;
}) {
  const sorted = [...reviews].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
      {/* サマリ */}
      <div className="rounded-2xl border border-line bg-white p-5 text-center lg:h-fit lg:text-left">
        <div className="flex items-center justify-center gap-2 lg:justify-start">
          <span className="font-num text-4xl font-extrabold text-ink">{rating.toFixed(1)}</span>
          <Star size={24} className="fill-gold text-gold" strokeWidth={0} />
        </div>
        <Rating value={rating} className="mt-2 justify-center lg:justify-start" />
        <p className="mt-2 text-sm text-muted">{count}件のレビュー</p>
      </div>

      {/* レビュー一覧 */}
      <ul className="space-y-4">
        {sorted.map((r, i) => (
          <li key={i} className="rounded-2xl border border-line bg-white p-5">
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star
                    key={k}
                    size={14}
                    className={cn(k < r.rating ? "fill-gold text-gold" : "fill-ink/10 text-ink/10")}
                    strokeWidth={0}
                  />
                ))}
              </div>
              <p className="text-sm font-bold text-ink">{r.title}</p>
              {r.family && <Badge variant="family">家族で利用</Badge>}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink/80">{r.body}</p>
            <p className="mt-2 text-xs text-muted">
              {r.author}・{r.date}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
