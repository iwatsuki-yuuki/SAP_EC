import type { Category, CategoryId, Scene, SceneId } from "@/lib/types";

/** 商品カテゴリ（icon は lucide-react のアイコン名、hue はプレースホルダ画像の基調色） */
export const categories: Category[] = [
  { id: "refrigerator", name: "冷蔵庫", icon: "Refrigerator", hue: "#2f6df6" },
  { id: "washing-machine", name: "洗濯機", icon: "WashingMachine", hue: "#1f9d8f" },
  { id: "microwave", name: "電子レンジ", icon: "Microwave", hue: "#e2521f" },
  { id: "rice-cooker", name: "炊飯器", icon: "CookingPot", hue: "#c98a1f" },
  { id: "air-conditioner", name: "エアコン", icon: "AirVent", hue: "#0ea5b7" },
  { id: "tv", name: "テレビ", icon: "Tv", hue: "#6d4df6" },
  { id: "laptop", name: "パソコン", icon: "Laptop", hue: "#3b4a66" },
  { id: "game", name: "ゲーム", icon: "Gamepad2", hue: "#d6358c" },
];

export const categoryMap: Record<CategoryId, Category> = Object.fromEntries(
  categories.map((c) => [c.id, c]),
) as Record<CategoryId, Category>;

/** 生活シーン別の導線 */
export const scenes: Scene[] = [
  {
    id: "single",
    name: "一人暮らし向け",
    tagline: "コンパクトでお手頃。はじめての一台に。",
    icon: "User",
    gradient: "from-sky-500 to-brand",
  },
  {
    id: "new-life",
    name: "新生活応援",
    tagline: "進学・就職・引っ越しにまとめて。",
    icon: "Sparkles",
    gradient: "from-brand to-indigo-600",
  },
  {
    id: "family",
    name: "ファミリー向け",
    tagline: "大容量・省エネ。家族みんなで使える。",
    icon: "Users",
    gradient: "from-accent to-orange-500",
  },
  {
    id: "childcare",
    name: "子育て家庭に",
    tagline: "時短・静音・安全設計で毎日をラクに。",
    icon: "Baby",
    gradient: "from-rose-400 to-accent",
  },
  {
    id: "dual-income",
    name: "共働き家庭に",
    tagline: "時短家電で家事の負担を減らす。",
    icon: "Clock",
    gradient: "from-violet-500 to-brand",
  },
  {
    id: "eco",
    name: "省エネ家電",
    tagline: "電気代にやさしい高効率モデル。",
    icon: "Leaf",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "bundle",
    name: "まとめ買いセット",
    tagline: "セット購入でさらにおトクに。",
    icon: "PackagePlus",
    gradient: "from-brand-dark to-navy",
  },
];

export const sceneMap: Record<SceneId, Scene> = Object.fromEntries(
  scenes.map((s) => [s.id, s]),
) as Record<SceneId, Scene>;

/** 商品特徴タグの日本語ラベル */
export const tagLabels: Record<string, string> = {
  family: "ファミリー向け",
  single: "一人暮らし向け",
  eco: "省エネ",
  "large-capacity": "大容量",
  quiet: "静音",
  "time-saving": "時短",
  safe: "安全設計",
};
