import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Tailwind クラスを安全に結合する */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 価格を日本円表記にする（例: 89800 → "89,800"） */
export function formatPrice(value: number): string {
  return value.toLocaleString("ja-JP");
}

/** 割引率（%）を求める。割引が無ければ null */
export function discountRate(price: number, listPrice?: number): number | null {
  if (!listPrice || listPrice <= price) return null;
  return Math.round((1 - price / listPrice) * 100);
}
