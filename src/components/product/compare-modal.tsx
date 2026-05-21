"use client";

import { X } from "lucide-react";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { categoryMap } from "@/lib/data/categories";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Rating } from "@/components/ui/rating";
import { ProductImage } from "@/components/product/product-image";

export function CompareModal({
  items,
  onClose,
}: {
  items: Product[];
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-navy/50 p-0 backdrop-blur-sm sm:items-center sm:p-6">
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="text-lg font-bold text-ink">商品を比較（{items.length}件）</h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-paper"
            aria-label="閉じる"
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-auto">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 w-28 bg-paper p-3 text-left text-xs font-semibold text-muted">
                  項目
                </th>
                {items.map((p) => (
                  <th key={p.id} className="border-l border-line p-3 align-top">
                    <Link href={`/products/${p.id}`} className="block space-y-2">
                      <ProductImage
                        category={p.category}
                        brand={p.brand}
                        className="aspect-[4/3] w-full rounded-lg"
                        iconSize={40}
                      />
                      <span className="line-clamp-2 text-left text-[13px] font-bold leading-snug text-ink">
                        {p.name}
                      </span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-ink">
              <Row label="ブランド">
                {items.map((p) => (
                  <Cell key={p.id}>
                    {p.brand === "own" ? <Badge variant="brand">A社ブランド</Badge> : p.maker}
                  </Cell>
                ))}
              </Row>
              <Row label="価格（税込）">
                {items.map((p) => (
                  <Cell key={p.id}>
                    <span className="font-num text-base font-extrabold">¥{formatPrice(p.price)}</span>
                  </Cell>
                ))}
              </Row>
              <Row label="評価">
                {items.map((p) => (
                  <Cell key={p.id}>
                    <Rating value={p.rating} count={p.reviewCount} />
                  </Cell>
                ))}
              </Row>
              <Row label="保証">
                {items.map((p) => (
                  <Cell key={p.id}>標準{p.warrantyYears}年（会員+2年）</Cell>
                ))}
              </Row>
              <Row label="在庫">
                {items.map((p) => (
                  <Cell key={p.id}>{p.stock === 0 ? "売り切れ" : "在庫あり"}</Cell>
                ))}
              </Row>
              <Row label="カテゴリ">
                {items.map((p) => (
                  <Cell key={p.id}>{categoryMap[p.category]?.name}</Cell>
                ))}
              </Row>
              <Row label="主な仕様">
                {items.map((p) => (
                  <Cell key={p.id}>
                    <ul className="space-y-1 text-xs text-muted">
                      {p.specs.slice(0, 4).map((s) => (
                        <li key={s.label}>
                          <span className="text-ink/60">{s.label}：</span>
                          {s.value}
                        </li>
                      ))}
                    </ul>
                  </Cell>
                ))}
              </Row>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <tr className="border-t border-line">
      <th className="sticky left-0 z-10 bg-paper p-3 text-left align-top text-xs font-semibold text-muted">
        {label}
      </th>
      {children}
    </tr>
  );
}

function Cell({ children }: { children: React.ReactNode }) {
  return <td className="border-l border-line p-3 align-top">{children}</td>;
}
