import type { MemberPlan } from "@/lib/types";

/** 会員プラン（ヒアリング: 無料会員 / 有料会員 700円/月） */
export const memberPlans: MemberPlan[] = [
  {
    id: "free",
    name: "無料会員",
    price: 0,
    pitch: "まずは無料で。次回からの購入がスムーズに。",
    benefits: [
      "会員情報を保存して入力を短縮",
      "お気に入り・購入履歴の管理",
      "お得情報メルマガの配信",
    ],
  },
  {
    id: "paid",
    name: "プレミアム会員",
    price: 700,
    pitch: "家電をよく買う家族に。送料も保証もおトク。",
    recommended: true,
    benefits: [
      "全国どこでも送料無料",
      "自社ポイント 5倍",
      "メーカー保証に +2年（A社限定の長期保証）",
      "会員限定クーポン（今後提供予定）",
    ],
  },
];
