"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronRight, GitCompare, SlidersHorizontal, X } from "lucide-react";
import { products, getProduct } from "@/lib/data/products";
import { categories, categoryMap, sceneMap, tagLabels } from "@/lib/data/categories";
import type { Brand, CategoryId, Product, SceneId, Tag } from "@/lib/types";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";
import { ProductImage } from "@/components/product/product-image";
import { CompareModal } from "@/components/product/compare-modal";
import { cn } from "@/lib/utils";

const sortOptions = [
  { value: "recommended", label: "おすすめ順" },
  { value: "own-first", label: "自社ブランド優先順" },
  { value: "popular", label: "人気順" },
  { value: "price-asc", label: "価格が安い順" },
  { value: "price-desc", label: "価格が高い順" },
  { value: "rating", label: "評価が高い順" },
  { value: "new", label: "新着順" },
];

const priceRanges = [
  { key: "all", label: "すべて" },
  { key: "u30000", label: "〜3万円" },
  { key: "30-100k", label: "3万〜10万円" },
  { key: "100-200k", label: "10万〜20万円" },
  { key: "o200k", label: "20万円〜" },
];

const tagOptions: Tag[] = ["family", "single", "eco", "large-capacity", "quiet", "time-saving"];

const MAX_COMPARE = 4;

function priceMatch(key: string, price: number) {
  switch (key) {
    case "u30000": return price < 30000;
    case "30-100k": return price >= 30000 && price < 100000;
    case "100-200k": return price >= 100000 && price < 200000;
    case "o200k": return price >= 200000;
    default: return true;
  }
}

function ownFirstKey(p: Product) {
  return (p.brand === "own" ? 0 : 1000) + p.popularity;
}

function sortProducts(list: Product[], sort: string) {
  const arr = [...list];
  switch (sort) {
    case "own-first":
    case "recommended": return arr.sort((a, b) => ownFirstKey(a) - ownFirstKey(b));
    case "popular": return arr.sort((a, b) => a.popularity - b.popularity);
    case "price-asc": return arr.sort((a, b) => a.price - b.price);
    case "price-desc": return arr.sort((a, b) => b.price - a.price);
    case "rating": return arr.sort((a, b) => b.rating - a.rating);
    case "new": return arr.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
    default: return arr;
  }
}

function toggle<T>(set: Set<T>, value: T): Set<T> {
  const next = new Set(set);
  if (next.has(value)) next.delete(value);
  else next.add(value);
  return next;
}

export function ProductBrowser({
  initial,
}: {
  initial: { category?: CategoryId; scene?: SceneId; brand?: Brand; q?: string };
}) {
  const [cats, setCats] = useState<Set<CategoryId>>(
    new Set(initial.category ? [initial.category] : []),
  );
  const [brands, setBrands] = useState<Set<Brand>>(new Set(initial.brand ? [initial.brand] : []));
  const [tags, setTags] = useState<Set<Tag>>(new Set());
  const [scene, setScene] = useState<SceneId | null>(initial.scene ?? null);
  const [price, setPrice] = useState("all");
  const [inStock, setInStock] = useState(false);
  const [highRated, setHighRated] = useState(false);
  const [q, setQ] = useState(initial.q ?? "");
  const [sort, setSort] = useState("recommended");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const filtered = useMemo(() => {
    const list = products.filter((p) => {
      if (cats.size && !cats.has(p.category)) return false;
      if (brands.size && !brands.has(p.brand)) return false;
      if (scene && !p.scenes.includes(scene)) return false;
      if (tags.size && ![...tags].some((t) => p.tags.includes(t))) return false;
      if (!priceMatch(price, p.price)) return false;
      if (inStock && p.stock === 0) return false;
      if (highRated && p.rating < 4) return false;
      if (q) {
        const hay = `${p.name} ${p.maker} ${categoryMap[p.category]?.name ?? ""}`.toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      return true;
    });
    return sortProducts(list, sort);
  }, [cats, brands, scene, tags, price, inStock, highRated, q, sort]);

  const hasActive =
    cats.size > 0 ||
    brands.size > 0 ||
    tags.size > 0 ||
    scene !== null ||
    price !== "all" ||
    inStock ||
    highRated ||
    q !== "";

  function clearAll() {
    setCats(new Set());
    setBrands(new Set());
    setTags(new Set());
    setScene(null);
    setPrice("all");
    setInStock(false);
    setHighRated(false);
    setQ("");
  }

  function toggleSelect(id: string) {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < MAX_COMPARE ? [...prev, id] : prev,
    );
  }

  const selectedProducts = selected
    .map((id) => getProduct(id))
    .filter((p): p is Product => Boolean(p));

  // ページ見出し
  const heading = q
    ? `「${q}」の検索結果`
    : brands.has("own") && brands.size === 1
      ? "A社ブランドの家電"
      : scene
        ? sceneMap[scene].name
        : cats.size === 1
          ? categoryMap[[...cats][0]].name
          : "すべての商品";

  const filterPanel = (
    <div className="space-y-6">
      <FilterGroup title="ブランド">
        {(["own", "other"] as Brand[]).map((b) => (
          <CheckRow
            key={b}
            checked={brands.has(b)}
            onChange={() => setBrands((s) => toggle(s, b))}
            label={b === "own" ? "A社ブランド" : "他社ブランド"}
            accent={b === "own"}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="カテゴリ">
        {categories.map((c) => (
          <CheckRow
            key={c.id}
            checked={cats.has(c.id)}
            onChange={() => setCats((s) => toggle(s, c.id))}
            label={c.name}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="価格">
        {priceRanges.map((r) => (
          <label key={r.key} className="flex cursor-pointer items-center gap-2.5 py-1 text-sm text-ink">
            <input
              type="radio"
              name="price"
              checked={price === r.key}
              onChange={() => setPrice(r.key)}
              className="h-4 w-4 accent-brand"
            />
            {r.label}
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="特徴">
        {tagOptions.map((t) => (
          <CheckRow
            key={t}
            checked={tags.has(t)}
            onChange={() => setTags((s) => toggle(s, t))}
            label={tagLabels[t]}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="こだわり条件">
        <CheckRow checked={inStock} onChange={() => setInStock((v) => !v)} label="在庫あり" />
        <CheckRow checked={highRated} onChange={() => setHighRated((v) => !v)} label="評価4.0以上" />
      </FilterGroup>
    </div>
  );

  return (
    <Container className="py-8">
      {/* パンくず */}
      <nav className="flex items-center gap-1.5 text-xs text-muted">
        <Link href="/" className="hover:text-brand">ホーム</Link>
        <ChevronRight size={13} />
        <span className="text-ink">商品一覧</span>
      </nav>

      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink sm:text-3xl">{heading}</h1>
          <p className="mt-1 text-sm text-muted">
            {scene ? sceneMap[scene].tagline : "条件で絞り込んで、ぴったりの家電を見つけましょう。"}
          </p>
        </div>
        <p className="font-num text-sm text-muted">
          <span className="text-lg font-bold text-ink">{filtered.length}</span> 件
        </p>
      </div>

      {/* アクティブな絞り込みチップ */}
      {hasActive && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {scene && <Chip onRemove={() => setScene(null)}>{sceneMap[scene].name}</Chip>}
          {q && <Chip onRemove={() => setQ("")}>検索: {q}</Chip>}
          {[...brands].map((b) => (
            <Chip key={b} onRemove={() => setBrands((s) => toggle(s, b))}>
              {b === "own" ? "A社ブランド" : "他社ブランド"}
            </Chip>
          ))}
          {[...cats].map((c) => (
            <Chip key={c} onRemove={() => setCats((s) => toggle(s, c))}>
              {categoryMap[c].name}
            </Chip>
          ))}
          {[...tags].map((t) => (
            <Chip key={t} onRemove={() => setTags((s) => toggle(s, t))}>
              {tagLabels[t]}
            </Chip>
          ))}
          {price !== "all" && (
            <Chip onRemove={() => setPrice("all")}>
              {priceRanges.find((r) => r.key === price)?.label}
            </Chip>
          )}
          {inStock && <Chip onRemove={() => setInStock(false)}>在庫あり</Chip>}
          {highRated && <Chip onRemove={() => setHighRated(false)}>評価4.0以上</Chip>}
          <button onClick={clearAll} className="text-xs font-semibold text-brand hover:underline">
            すべてクリア
          </button>
        </div>
      )}

      <div className="mt-6 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* サイドバー（PC） */}
        <aside className="hidden lg:block">
          <div className="sticky top-32 rounded-2xl border border-line bg-white p-5 shadow-card">
            {filterPanel}
          </div>
        </aside>

        <div>
          {/* ツールバー */}
          <div className="mb-5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold text-ink lg:hidden"
            >
              <SlidersHorizontal size={16} />
              絞り込み
            </button>
            <label className="ml-auto flex items-center gap-2 text-sm">
              <span className="hidden text-muted sm:inline">並び替え</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-10 rounded-full border border-line bg-white px-4 pr-8 text-sm font-medium text-ink outline-none focus:border-brand"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </label>
          </div>

          {/* モバイル用フィルタ */}
          {filtersOpen && (
            <div className="mb-5 rounded-2xl border border-line bg-white p-5 lg:hidden">
              {filterPanel}
            </div>
          )}

          {/* グリッド */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  compare={{
                    selected: selected.includes(p.id),
                    onToggle: toggleSelect,
                    disabled: selected.length >= MAX_COMPARE,
                  }}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-line bg-white p-12 text-center">
              <p className="text-base font-bold text-ink">条件に合う商品が見つかりませんでした</p>
              <p className="mt-1.5 text-sm text-muted">
                絞り込み条件を減らすか、別のカテゴリをお試しください。
              </p>
              <Button variant="outline" className="mt-5" onClick={clearAll}>
                条件をクリア
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* 比較バー */}
      {selectedProducts.length > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-line bg-white/95 backdrop-blur">
          <Container className="flex items-center gap-4 py-3">
            <div className="flex flex-1 items-center gap-2 overflow-x-auto hide-scrollbar">
              <span className="hidden shrink-0 text-sm font-semibold text-ink sm:inline">
                比較リスト
              </span>
              {selectedProducts.map((p) => (
                <span key={p.id} className="relative shrink-0">
                  <ProductImage
                    category={p.category}
                    brand={p.brand}
                    className="h-12 w-12 rounded-lg"
                    iconSize={22}
                  />
                  <button
                    onClick={() => toggleSelect(p.id)}
                    className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-navy text-white"
                    aria-label="比較から外す"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
              <span className="shrink-0 text-xs text-muted">/ 最大{MAX_COMPARE}件</span>
            </div>
            <Button
              onClick={() => setCompareOpen(true)}
              disabled={selectedProducts.length < 2}
              className="shrink-0"
            >
              <GitCompare size={18} />
              比較する（{selectedProducts.length}）
            </Button>
          </Container>
        </div>
      )}

      {compareOpen && (
        <CompareModal items={selectedProducts} onClose={() => setCompareOpen(false)} />
      )}
    </Container>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-2.5 text-sm font-bold text-ink">{title}</h3>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

function CheckRow({
  checked,
  onChange,
  label,
  accent,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  accent?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm text-ink">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 rounded accent-brand" />
      <span className={cn(accent && "font-semibold text-brand")}>{label}</span>
    </label>
  );
}

function Chip({ children, onRemove }: { children: React.ReactNode; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-dark">
      {children}
      <button onClick={onRemove} aria-label="外す" className="grid h-4 w-4 place-items-center rounded-full hover:bg-brand-100">
        <X size={12} />
      </button>
    </span>
  );
}
