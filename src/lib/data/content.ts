import type { Bundle } from "@/lib/types";

/** ホームのメインビジュアル（季節キャンペーン） */
export interface Campaign {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  badge?: string;
}

export const campaigns: Campaign[] = [
  {
    id: "new-life",
    eyebrow: "期間限定キャンペーン",
    title: "新生活応援セール",
    subtitle: "冷蔵庫・洗濯機・電子レンジのまとめ買いで、最大15%OFF＋設置無料。",
    cta: "セット商品を見る",
    href: "/products?scene=new-life",
    badge: "1〜3月限定",
  },
];

/** ホーム上部のサブバナー */
export const promoBanners = [
  {
    id: "summer",
    title: "夏のサマーキャンペーン",
    text: "エアコン早期購入で工事費割引",
    tone: "accent" as const,
  },
  {
    id: "warranty",
    title: "プレミアム会員は +2年保証",
    text: "メーカー保証にA社が上乗せ",
    tone: "gold" as const,
  },
  {
    id: "eco",
    title: "省エネ家電で電気代を節約",
    text: "高効率モデルを特集中",
    tone: "eco" as const,
  },
];

/** 保証・サポート訴求（A社の強み） */
export const supportPoints = [
  {
    icon: "ShieldCheck",
    title: "安心の長期保証",
    text: "メーカー保証に加え、プレミアム会員は +2年。修理サポートも自社対応。",
  },
  {
    icon: "Truck",
    title: "配送・設置までおまかせ",
    text: "大型家電も配送から設置・古い家電の引き取りまで対応。",
  },
  {
    icon: "Headset",
    title: "店舗品質の家電相談",
    text: "知識豊富なスタッフのノウハウを、チャットと診断でオンラインでも。",
  },
  {
    icon: "RotateCcw",
    title: "返品・交換も安心",
    text: "到着後の初期不良はもちろん、わかりやすい返品・交換条件。",
  },
];

/** セット購入・まとめ買い提案 */
export const bundles: Bundle[] = [
  {
    id: "new-life-set",
    name: "新生活スタートセット",
    description: "冷蔵庫・洗濯機・電子レンジの定番3点。ひとり暮らしの準備がこれひとつで。",
    scene: "new-life",
    productIds: ["a-fridge-160", "a-washer-7", "a-microwave-flat"],
    discount: 12000,
  },
  {
    id: "family-set",
    name: "ファミリー大容量セット",
    description: "大容量冷蔵庫＋ドラム式洗濯機。家族が増えても余裕の組み合わせ。",
    scene: "family",
    productIds: ["a-fridge-500", "a-washer-drum-12"],
    discount: 25000,
  },
];
