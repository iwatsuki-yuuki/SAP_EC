import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { scenes } from "@/lib/data/categories";
import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="mt-20 bg-navy text-white/80">
      <Container className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-white font-num text-xl font-extrabold text-brand">
              A
            </span>
            <span className="font-display text-lg font-extrabold text-white">A社デンキ</span>
          </Link>
          <p className="text-sm leading-relaxed text-white/70">
            ドイツ生まれの家電量販店。店舗で培った知識と強い保証を、オンラインでも。家族の暮らしに合う一台が見つかります。
          </p>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-gold">
            <ShieldCheck size={14} />
            安心の長期保証・設置サービス
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">カテゴリから探す</h3>
          <ul className="space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/products?category=${c.id}`} className="hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">暮らしから探す</h3>
          <ul className="space-y-2.5 text-sm">
            {scenes.map((s) => (
              <li key={s.id}>
                <Link href={`/products?scene=${s.id}`} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold text-white">サポート</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-white/50" />
              0120-000-000（10:00–19:00）
            </li>
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-white/50" />
              support@example.com
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={15} className="text-white/50" />
              保証・配送・設置のご案内
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} A社デンキ ONLINE STORE（本サイトはUI改善提案のプロトタイプです）</p>
          <p className="flex gap-4">
            <span className="hover:text-white">利用規約</span>
            <span className="hover:text-white">プライバシー</span>
            <span className="hover:text-white">特定商取引法</span>
          </p>
        </Container>
      </div>
    </footer>
  );
}
