/** ブランド種別: own = A社自社ブランド / other = 他社ブランド */
export type Brand = "own" | "other";

/** 商品カテゴリ */
export type CategoryId =
  | "refrigerator"
  | "washing-machine"
  | "microwave"
  | "rice-cooker"
  | "air-conditioner"
  | "tv"
  | "laptop"
  | "game";

/** 生活シーン（探しやすさのための導線） */
export type SceneId =
  | "single"
  | "new-life"
  | "family"
  | "childcare"
  | "dual-income"
  | "eco"
  | "bundle";

/** 商品特徴タグ */
export type Tag =
  | "family"
  | "single"
  | "eco"
  | "large-capacity"
  | "quiet"
  | "time-saving"
  | "safe";

export interface Review {
  author: string;
  rating: number;
  date: string;
  /** 家族で利用しているユーザーのレビューか */
  family?: boolean;
  title: string;
  body: string;
}

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  brand: Brand;
  /** メーカー名（自社ブランドは "A社"） */
  maker: string;
  category: CategoryId;
  /** 販売価格（円） */
  price: number;
  /** 定価（割引表示用。割引が無い場合は未設定） */
  listPrice?: number;
  rating: number;
  reviewCount: number;
  reviews: Review[];
  /** 在庫数。0 で売り切れ */
  stock: number;
  /** 標準保証年数（有料会員はさらに +2 年） */
  warrantyYears: number;
  /** 新着判定に使う発売日 */
  releaseDate: string;
  /** 人気順（小さいほど人気） */
  popularity: number;
  tags: Tag[];
  scenes: SceneId[];
  specs: Spec[];
  /** 訴求ポイント（詳細ページの見出し用） */
  highlights: string[];
  description: string;
}

export interface Category {
  id: CategoryId;
  name: string;
  /** lucide-react のアイコン名に対応するキー */
  icon: string;
  /** カテゴリのアクセント色（プレースホルダ画像などに使用） */
  hue: string;
}

export interface Scene {
  id: SceneId;
  name: string;
  tagline: string;
  icon: string;
  /** 背景グラデーション用クラス */
  gradient: string;
}

export interface MemberPlan {
  id: "free" | "paid";
  name: string;
  price: number;
  pitch: string;
  benefits: string[];
  recommended?: boolean;
}

export interface Bundle {
  id: string;
  name: string;
  description: string;
  scene: SceneId;
  productIds: string[];
  /** セット割引額（円） */
  discount: number;
}
