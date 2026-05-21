import type { Metadata } from "next";
import { categoryMap, sceneMap } from "@/lib/data/categories";
import type { Brand, CategoryId, SceneId } from "@/lib/types";
import { ProductBrowser } from "@/components/product/product-browser";

export const metadata: Metadata = {
  title: "商品一覧｜A社デンキ ONLINE STORE",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;

  const category =
    typeof sp.category === "string" && (sp.category as CategoryId) in categoryMap
      ? (sp.category as CategoryId)
      : undefined;
  const scene =
    typeof sp.scene === "string" && (sp.scene as SceneId) in sceneMap
      ? (sp.scene as SceneId)
      : undefined;
  const brand = sp.brand === "own" || sp.brand === "other" ? (sp.brand as Brand) : undefined;
  const q = typeof sp.q === "string" ? sp.q : undefined;

  return (
    <ProductBrowser
      key={`${category ?? ""}|${scene ?? ""}|${brand ?? ""}|${q ?? ""}`}
      initial={{ category, scene, brand, q }}
    />
  );
}
