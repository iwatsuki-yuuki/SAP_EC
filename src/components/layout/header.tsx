"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Menu, Search, ShieldCheck, ShoppingCart, User, X } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { Container } from "@/components/ui/container";

const primaryLinks = [
  { label: "A社ブランド", href: "/products?brand=own" },
  { label: "ファミリー特集", href: "/products?scene=family" },
  { label: "新生活セット", href: "/products?scene=new-life" },
  { label: "省エネ家電", href: "/products?scene=eco" },
];

export function Header() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    const query = q.trim();
    router.push(query ? `/products?q=${encodeURIComponent(query)}` : "/products");
    setOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      {/* お知らせバー */}
      <div className="bg-navy text-white">
        <Container className="flex h-9 items-center justify-center gap-2 text-xs font-medium">
          <ShieldCheck size={14} className="text-gold" />
          <span>プレミアム会員は<strong className="mx-1 font-bold text-gold">送料無料＋保証2年</strong>｜ 新生活応援セール開催中</span>
        </Container>
      </div>

      <div className="border-b border-line">
        <Container className="flex h-16 items-center gap-4">
          {/* ロゴ */}
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand font-num text-xl font-extrabold text-white shadow-sm shadow-brand/40">
              A
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg font-extrabold tracking-tight text-ink">A社デンキ</span>
              <span className="block font-num text-[10px] font-semibold tracking-[0.18em] text-muted">ONLINE STORE</span>
            </span>
          </Link>

          {/* 検索（PC） */}
          <form onSubmit={submitSearch} className="relative hidden flex-1 md:block">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              type="search"
              placeholder="冷蔵庫・洗濯機・型番などで検索"
              className="h-11 w-full rounded-full border border-line bg-paper pl-11 pr-4 text-sm outline-none transition-colors focus:border-brand focus:bg-white"
            />
          </form>

          {/* 右側アクション */}
          <nav className="ml-auto flex items-center gap-1 md:ml-0">
            <Link
              href="/products?brand=own"
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink hover:bg-paper lg:flex"
            >
              <Heart size={18} className="text-muted" />
              お気に入り
            </Link>
            <Link
              href="#member"
              className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink hover:bg-paper sm:flex"
            >
              <User size={18} className="text-muted" />
              会員登録／ログイン
            </Link>
            <button
              type="button"
              className="relative flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
            >
              <ShoppingCart size={18} />
              <span className="hidden sm:inline">カート</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 font-num text-[11px] font-bold">0</span>
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="ml-1 grid h-10 w-10 place-items-center rounded-full border border-line text-ink md:hidden"
              aria-label="メニュー"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </nav>
        </Container>
      </div>

      {/* カテゴリナビ（PC） */}
      <div className="hidden border-b border-line bg-white md:block">
        <Container className="flex h-12 items-center gap-1 overflow-x-auto hide-scrollbar">
          {primaryLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-bold text-brand hover:bg-brand-50"
            >
              {l.label}
            </Link>
          ))}
          <span className="mx-1 h-4 w-px bg-line" />
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/products?category=${c.id}`}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium text-muted hover:bg-paper hover:text-ink"
            >
              {c.name}
            </Link>
          ))}
        </Container>
      </div>

      {/* モバイルメニュー */}
      {open && (
        <div className="border-b border-line bg-white md:hidden">
          <Container className="space-y-4 py-4">
            <form onSubmit={submitSearch} className="relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                type="search"
                placeholder="商品を検索"
                className="h-11 w-full rounded-full border border-line bg-paper pl-11 pr-4 text-sm outline-none focus:border-brand focus:bg-white"
              />
            </form>
            <div className="flex flex-wrap gap-2">
              {primaryLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-full bg-brand-50 px-3 py-2 text-sm font-bold text-brand-dark"
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((c) => (
                <Link
                  key={c.id}
                  href={`/products?category=${c.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-line px-3 py-2.5 text-sm font-medium text-ink"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
