import type { Product } from "@/lib/types";

/**
 * 商品モックデータ。
 * brand: "own" = A社自社ブランド（高利益・販売促進対象） / "other" = 他社ブランド。
 * 他社ブランド名はすべて架空。
 */
export const products: Product[] = [
  // ───────── 冷蔵庫 ─────────
  {
    id: "a-fridge-160",
    name: "A社 2ドア冷蔵庫 160L フラットデザイン",
    brand: "own",
    maker: "A社",
    category: "refrigerator",
    price: 39800,
    listPrice: 46800,
    rating: 4.5,
    reviewCount: 214,
    stock: 32,
    warrantyYears: 1,
    releaseDate: "2025-12-01",
    popularity: 3,
    tags: ["single", "eco"],
    scenes: ["single", "new-life"],
    specs: [
      { label: "定格内容積", value: "160L（冷蔵112L / 冷凍48L）" },
      { label: "ドア数", value: "2ドア（右開き）" },
      { label: "年間消費電力量", value: "280kWh/年" },
      { label: "外形寸法（幅）", value: "479mm" },
    ],
    highlights: ["一人暮らしにちょうどいい容量", "静音32dBで寝室近くでも快適", "高コスパの自社ブランド"],
    description:
      "はじめての一台にぴったりの2ドア冷蔵庫。スリム幅で狭いキッチンにも置きやすく、省エネ設計で電気代も抑えられます。",
    reviews: [
      { author: "はじめての一人暮らし", rating: 5, date: "2026-03-12", title: "新生活にちょうどいい", body: "サイズも価格も理想的。静かで満足です。" },
      { author: "学生A", rating: 4, date: "2026-02-02", title: "コスパ良し", body: "安いのに作りがしっかり。冷凍庫がもう少し広いと完璧。" },
    ],
  },
  {
    id: "a-fridge-300",
    name: "A社 3ドア冷蔵庫 300L 自動製氷",
    brand: "own",
    maker: "A社",
    category: "refrigerator",
    price: 98000,
    rating: 4.4,
    reviewCount: 96,
    stock: 14,
    warrantyYears: 1,
    releaseDate: "2025-09-20",
    popularity: 9,
    tags: ["family", "eco"],
    scenes: ["dual-income", "family"],
    specs: [
      { label: "定格内容積", value: "300L" },
      { label: "ドア数", value: "3ドア" },
      { label: "年間消費電力量", value: "330kWh/年" },
      { label: "製氷", value: "自動製氷" },
    ],
    highlights: ["2〜3人暮らしにちょうどいい", "自動製氷つき", "省エネ基準達成"],
    description: "ふたり暮らし〜小さなご家庭に。野菜室が真ん中で使いやすいレイアウトです。",
    reviews: [
      { author: "共働き夫婦", rating: 5, date: "2026-01-18", family: true, title: "ちょうどいい大きさ", body: "作り置きもしっかり入ります。" },
    ],
  },
  {
    id: "a-fridge-500",
    name: "A社 大容量フレンチドア冷蔵庫 501L",
    brand: "own",
    maker: "A社",
    category: "refrigerator",
    price: 168000,
    listPrice: 198000,
    rating: 4.7,
    reviewCount: 158,
    stock: 8,
    warrantyYears: 1,
    releaseDate: "2026-01-15",
    popularity: 2,
    tags: ["family", "large-capacity", "eco"],
    scenes: ["family", "childcare", "bundle"],
    specs: [
      { label: "定格内容積", value: "501L" },
      { label: "ドア数", value: "観音開き 6ドア" },
      { label: "年間消費電力量", value: "290kWh/年（省エネNo.1クラス）" },
      { label: "製氷", value: "自動製氷・急速冷凍" },
    ],
    highlights: ["家族4人でも余裕の大容量", "まとめ買い・作り置きに最適", "省エネトップクラスで電気代も安心"],
    description:
      "週末のまとめ買いにも余裕で対応する大容量モデル。大きな冷凍室で食材ストックもたっぷり。家族の食卓を支える一台です。",
    reviews: [
      { author: "4人家族のママ", rating: 5, date: "2026-02-20", family: true, title: "まとめ買いがラクに", body: "週末にまとめ買いしても余裕。冷凍室が広くて助かります。" },
      { author: "料理好き父さん", rating: 5, date: "2026-01-30", family: true, title: "省エネなのに大容量", body: "これだけ大きいのに電気代が上がらず驚き。" },
      { author: "口コミ見て購入", rating: 4, date: "2025-12-22", title: "満足", body: "搬入も設置サービスでスムーズでした。" },
    ],
  },
  {
    id: "n-fridge-450",
    name: "ノルディア 冷蔵庫 450L NF-450",
    brand: "other",
    maker: "ノルディア",
    category: "refrigerator",
    price: 182000,
    rating: 4.3,
    reviewCount: 73,
    stock: 11,
    warrantyYears: 1,
    releaseDate: "2025-08-10",
    popularity: 15,
    tags: ["family", "large-capacity"],
    scenes: ["family"],
    specs: [
      { label: "定格内容積", value: "450L" },
      { label: "ドア数", value: "5ドア" },
      { label: "年間消費電力量", value: "340kWh/年" },
      { label: "製氷", value: "自動製氷" },
    ],
    highlights: ["大容量5ドア", "野菜室まんなか"],
    description: "他社ブランドの大容量モデル。使い勝手の良い5ドアタイプ。",
    reviews: [
      { author: "家電好き", rating: 4, date: "2026-01-05", family: true, title: "問題なし", body: "普通に良い冷蔵庫です。" },
    ],
  },

  // ───────── 洗濯機 ─────────
  {
    id: "a-washer-7",
    name: "A社 全自動洗濯機 7kg シンプル操作",
    brand: "own",
    maker: "A社",
    category: "washing-machine",
    price: 32800,
    listPrice: 39800,
    rating: 4.4,
    reviewCount: 187,
    stock: 40,
    warrantyYears: 1,
    releaseDate: "2025-11-10",
    popularity: 5,
    tags: ["single", "quiet"],
    scenes: ["single", "new-life"],
    specs: [
      { label: "洗濯容量", value: "7kg" },
      { label: "タイプ", value: "縦型・全自動" },
      { label: "運転音", value: "洗い32dB / 脱水40dB" },
      { label: "消費電力", value: "330W" },
    ],
    highlights: ["一人〜二人暮らしに十分な7kg", "静音で夜でも回せる", "操作がシンプル"],
    description: "ボタンが分かりやすく、はじめてでも迷わない縦型洗濯機。新生活の定番です。",
    reviews: [
      { author: "新社会人", rating: 5, date: "2026-03-01", title: "静かで助かる", body: "夜に回しても気にならない静かさ。" },
      { author: "節約志向", rating: 4, date: "2026-02-10", title: "十分", body: "一人暮らしには必要十分です。" },
    ],
  },
  {
    id: "a-washer-9",
    name: "A社 全自動洗濯機 9kg 大容量",
    brand: "own",
    maker: "A社",
    category: "washing-machine",
    price: 64800,
    rating: 4.3,
    reviewCount: 64,
    stock: 18,
    warrantyYears: 1,
    releaseDate: "2025-10-05",
    popularity: 12,
    tags: ["family", "large-capacity"],
    scenes: ["family"],
    specs: [
      { label: "洗濯容量", value: "9kg" },
      { label: "タイプ", value: "縦型・全自動" },
      { label: "運転音", value: "洗い34dB" },
      { label: "消費電力", value: "400W" },
    ],
    highlights: ["まとめ洗いできる9kg", "ガンコ汚れもしっかり"],
    description: "部活の洗濯物が多いご家庭にも。たっぷり洗える大容量縦型。",
    reviews: [
      { author: "中学生の母", rating: 4, date: "2026-01-22", family: true, title: "たくさん洗える", body: "部活のユニフォームもまとめて洗えます。" },
    ],
  },
  {
    id: "a-washer-drum-12",
    name: "A社 ドラム式洗濯乾燥機 12kg 静音・時短",
    brand: "own",
    maker: "A社",
    category: "washing-machine",
    price: 218000,
    listPrice: 248000,
    rating: 4.8,
    reviewCount: 241,
    stock: 6,
    warrantyYears: 1,
    releaseDate: "2026-02-01",
    popularity: 1,
    tags: ["family", "large-capacity", "quiet", "time-saving"],
    scenes: ["family", "childcare", "dual-income", "bundle"],
    specs: [
      { label: "洗濯/乾燥容量", value: "洗濯12kg / 乾燥6kg" },
      { label: "タイプ", value: "ドラム式・ヒートポンプ乾燥" },
      { label: "運転音", value: "洗い29dB（業界トップクラスの静音）" },
      { label: "時短", value: "洗濯〜乾燥 最短98分" },
    ],
    highlights: ["洗濯から乾燥まで自動で時短", "29dBの静音設計で夜も安心", "共働き・子育て家庭に一番人気"],
    description:
      "洗濯から乾燥までボタンひとつ。干す手間がなくなり、忙しい毎日に時間の余裕が生まれます。静音設計で家族が寝ている間にも回せます。",
    reviews: [
      { author: "共働き3人家族", rating: 5, date: "2026-03-08", family: true, title: "もう手放せない", body: "干す作業がゼロに。夜回しても静かで本当に助かっています。" },
      { author: "子育て中", rating: 5, date: "2026-02-25", family: true, title: "時短効果がすごい", body: "保育園の準備が朝ラクになりました。" },
      { author: "家電比較中だった", rating: 4, date: "2026-02-12", title: "保証が決め手", body: "他社と迷いましたが、+2年保証でA社にしました。" },
    ],
  },
  {
    id: "t-washer-drum-11",
    name: "テクノス ドラム式洗濯乾燥機 11kg TX-D11",
    brand: "other",
    maker: "テクノス",
    category: "washing-machine",
    price: 235000,
    rating: 4.5,
    reviewCount: 132,
    stock: 9,
    warrantyYears: 1,
    releaseDate: "2025-09-01",
    popularity: 8,
    tags: ["family", "large-capacity", "time-saving"],
    scenes: ["family", "dual-income"],
    specs: [
      { label: "洗濯/乾燥容量", value: "洗濯11kg / 乾燥6kg" },
      { label: "タイプ", value: "ドラム式" },
      { label: "運転音", value: "洗い32dB" },
      { label: "時短", value: "最短120分" },
    ],
    highlights: ["人気の他社ドラム式", "自動投入対応"],
    description: "他社ブランドの定番ドラム式。洗剤自動投入に対応。",
    reviews: [
      { author: "乗り換え組", rating: 5, date: "2026-01-14", family: true, title: "満足", body: "自動投入が便利です。" },
    ],
  },

  // ───────── 電子レンジ ─────────
  {
    id: "a-microwave-flat",
    name: "A社 フラット単機能電子レンジ 18L",
    brand: "own",
    maker: "A社",
    category: "microwave",
    price: 12800,
    rating: 4.2,
    reviewCount: 156,
    stock: 55,
    warrantyYears: 1,
    releaseDate: "2025-11-25",
    popularity: 7,
    tags: ["single"],
    scenes: ["single", "new-life"],
    specs: [
      { label: "庫内容量", value: "18L" },
      { label: "タイプ", value: "フラットテーブル単機能" },
      { label: "出力", value: "700W / 500W" },
      { label: "ヘルツ", value: "全国対応（ヘルツフリー）" },
    ],
    highlights: ["お手入れ簡単なフラット庫内", "ヘルツフリーで引っ越しも安心", "新生活の定番価格"],
    description: "あたため中心のシンプルな単機能レンジ。庫内フラットで掃除がラク。",
    reviews: [
      { author: "ミニマリスト", rating: 4, date: "2026-02-18", title: "十分", body: "あたためだけなら必要十分。掃除しやすい。" },
    ],
  },
  {
    id: "a-oven-range",
    name: "A社 スチームオーブンレンジ 26L 時短メニュー搭載",
    brand: "own",
    maker: "A社",
    category: "microwave",
    price: 49800,
    listPrice: 58000,
    rating: 4.6,
    reviewCount: 88,
    stock: 21,
    warrantyYears: 1,
    releaseDate: "2026-01-08",
    popularity: 6,
    tags: ["family", "time-saving"],
    scenes: ["family", "childcare", "dual-income"],
    specs: [
      { label: "庫内容量", value: "26L" },
      { label: "タイプ", value: "スチームオーブンレンジ" },
      { label: "オーブン温度", value: "100〜250℃" },
      { label: "自動メニュー", value: "120種（時短・ヘルシー）" },
    ],
    highlights: ["1台で温め・オーブン・スチーム", "時短自動メニューが豊富", "家族の食事づくりをサポート"],
    description: "毎日の調理を時短に。スチームでヘルシー調理もでき、子育て家庭の食事づくりを助けます。",
    reviews: [
      { author: "時短重視ママ", rating: 5, date: "2026-02-28", family: true, title: "毎日使ってます", body: "自動メニューで一品増やせるのが嬉しい。" },
      { author: "料理初心者", rating: 4, date: "2026-01-20", title: "便利", body: "ボタンひとつで失敗しにくい。" },
    ],
  },
  {
    id: "b-microwave",
    name: "ブリオ オーブンレンジ 23L BR-23",
    brand: "other",
    maker: "ブリオ",
    category: "microwave",
    price: 39800,
    rating: 4.1,
    reviewCount: 47,
    stock: 16,
    warrantyYears: 1,
    releaseDate: "2025-07-15",
    popularity: 18,
    tags: ["family"],
    scenes: ["family"],
    specs: [
      { label: "庫内容量", value: "23L" },
      { label: "タイプ", value: "オーブンレンジ" },
      { label: "出力", value: "900W" },
      { label: "自動メニュー", value: "60種" },
    ],
    highlights: ["他社の標準オーブンレンジ"],
    description: "他社ブランドの標準的なオーブンレンジ。",
    reviews: [
      { author: "買い替え", rating: 4, date: "2025-12-10", title: "普通に良い", body: "問題なく使えています。" },
    ],
  },

  // ───────── 炊飯器 ─────────
  {
    id: "a-rice-3",
    name: "A社 IH炊飯器 3合 コンパクト",
    brand: "own",
    maker: "A社",
    category: "rice-cooker",
    price: 14800,
    rating: 4.3,
    reviewCount: 121,
    stock: 38,
    warrantyYears: 1,
    releaseDate: "2025-10-30",
    popularity: 13,
    tags: ["single"],
    scenes: ["single", "new-life"],
    specs: [
      { label: "炊飯容量", value: "3合" },
      { label: "加熱方式", value: "IH" },
      { label: "内釜", value: "厚釜コート" },
      { label: "メニュー", value: "白米・早炊き・おかゆ" },
    ],
    highlights: ["一人暮らしに最適な3合", "IHでふっくら", "場所を取らないコンパクト"],
    description: "コンパクトでもIHでしっかりおいしく。一人暮らしのキッチンにおすすめ。",
    reviews: [
      { author: "自炊はじめました", rating: 4, date: "2026-02-05", title: "おいしく炊ける", body: "安いのにごはんがおいしい。" },
    ],
  },
  {
    id: "a-rice-5",
    name: "A社 圧力IH炊飯器 5.5合 銘柄炊き",
    brand: "own",
    maker: "A社",
    category: "rice-cooker",
    price: 38000,
    listPrice: 45000,
    rating: 4.7,
    reviewCount: 134,
    stock: 24,
    warrantyYears: 1,
    releaseDate: "2026-01-12",
    popularity: 4,
    tags: ["family", "time-saving"],
    scenes: ["family", "childcare"],
    specs: [
      { label: "炊飯容量", value: "5.5合" },
      { label: "加熱方式", value: "圧力IH" },
      { label: "内釜", value: "備長炭コート厚釜" },
      { label: "メニュー", value: "銘柄炊き・時短・冷凍ごはん" },
    ],
    highlights: ["家族の毎日にちょうどいい5.5合", "冷凍ごはんもおいしいメニュー", "時短炊きで忙しい朝も"],
    description: "圧力IHでもちもちのごはん。冷凍してもおいしいメニュー搭載で、まとめ炊きにも便利です。",
    reviews: [
      { author: "5人家族", rating: 5, date: "2026-02-22", family: true, title: "ごはんが甘い", body: "子どもがおかわりするように。" },
      { author: "弁当作り", rating: 5, date: "2026-01-25", family: true, title: "冷凍ごはんが美味", body: "まとめ炊き＆冷凍が定番に。" },
    ],
  },
  {
    id: "h-rice-5",
    name: "ハルモ 炊飯器 5.5合 HR-55",
    brand: "other",
    maker: "ハルモ",
    category: "rice-cooker",
    price: 42000,
    rating: 4.4,
    reviewCount: 58,
    stock: 13,
    warrantyYears: 1,
    releaseDate: "2025-08-28",
    popularity: 17,
    tags: ["family"],
    scenes: ["family"],
    specs: [
      { label: "炊飯容量", value: "5.5合" },
      { label: "加熱方式", value: "圧力IH" },
      { label: "内釜", value: "鉄器コート" },
      { label: "メニュー", value: "80種" },
    ],
    highlights: ["他社の高機能炊飯器"],
    description: "他社ブランドの圧力IH炊飯器。",
    reviews: [
      { author: "ごはん党", rating: 4, date: "2025-12-15", family: true, title: "おいしい", body: "満足しています。" },
    ],
  },

  // ───────── エアコン ─────────
  {
    id: "a-aircon-6",
    name: "A社 ルームエアコン 6畳用 省エネモデル",
    brand: "own",
    maker: "A社",
    category: "air-conditioner",
    price: 64800,
    listPrice: 74800,
    rating: 4.4,
    reviewCount: 109,
    stock: 27,
    warrantyYears: 1,
    releaseDate: "2025-12-15",
    popularity: 10,
    tags: ["single", "eco"],
    scenes: ["single", "eco", "new-life"],
    specs: [
      { label: "適用畳数", value: "6畳（おもに）" },
      { label: "省エネ基準", value: "達成率100%" },
      { label: "期間消費電力量", value: "717kWh" },
      { label: "暖房", value: "対応（冷暖房）" },
    ],
    highlights: ["ワンルームにちょうどいい6畳用", "省エネで電気代にやさしい", "サマーキャンペーン対象"],
    description: "一人暮らしのお部屋に。省エネ性能が高く、夏も冬も電気代を抑えられます。",
    reviews: [
      { author: "引っ越し", rating: 4, date: "2026-03-03", title: "工事も早い", body: "設置までスムーズでした。" },
    ],
  },
  {
    id: "a-aircon-14",
    name: "A社 ルームエアコン 14畳用 省エネ・静音",
    brand: "own",
    maker: "A社",
    category: "air-conditioner",
    price: 138000,
    rating: 4.5,
    reviewCount: 76,
    stock: 12,
    warrantyYears: 1,
    releaseDate: "2026-01-20",
    popularity: 11,
    tags: ["family", "eco", "quiet"],
    scenes: ["family", "eco"],
    specs: [
      { label: "適用畳数", value: "14畳（おもに）" },
      { label: "省エネ基準", value: "達成率107%" },
      { label: "期間消費電力量", value: "1,420kWh" },
      { label: "静音", value: "最小19dB" },
    ],
    highlights: ["リビングを快適にする14畳用", "省エネ＆静音設計", "電気代を抑えたい家族に"],
    description: "家族が集まるリビング向け。高い省エネ性能と静音性を両立しました。",
    reviews: [
      { author: "リビング用に", rating: 5, date: "2026-02-15", family: true, title: "電気代が下がった", body: "前のエアコンより明らかに省エネ。" },
    ],
  },
  {
    id: "z-aircon-10",
    name: "ゼノン エアコン 10畳用 ZN-10",
    brand: "other",
    maker: "ゼノン",
    category: "air-conditioner",
    price: 119000,
    rating: 4.2,
    reviewCount: 41,
    stock: 0,
    warrantyYears: 1,
    releaseDate: "2025-06-01",
    popularity: 22,
    tags: ["family"],
    scenes: ["family"],
    specs: [
      { label: "適用畳数", value: "10畳（おもに）" },
      { label: "省エネ基準", value: "達成率100%" },
      { label: "期間消費電力量", value: "1,000kWh" },
      { label: "暖房", value: "対応" },
    ],
    highlights: ["他社の10畳モデル"],
    description: "他社ブランドの10畳用エアコン。",
    reviews: [
      { author: "夏前に購入", rating: 4, date: "2025-07-02", title: "普通", body: "問題なく使えています。" },
    ],
  },

  // ───────── テレビ ─────────
  {
    id: "a-tv-50",
    name: "A社 4K液晶テレビ 50型 ネット動画対応",
    brand: "own",
    maker: "A社",
    category: "tv",
    price: 79800,
    listPrice: 92000,
    rating: 4.5,
    reviewCount: 167,
    stock: 19,
    warrantyYears: 1,
    releaseDate: "2025-12-20",
    popularity: 8,
    tags: ["family"],
    scenes: ["family"],
    specs: [
      { label: "画面サイズ", value: "50V型" },
      { label: "解像度", value: "4K（3840×2160）" },
      { label: "HDR", value: "対応" },
      { label: "チューナー", value: "地上/BS/110度CS 4K" },
    ],
    highlights: ["リビングにちょうどいい50型", "主要ネット動画に対応", "高コスパの自社4K"],
    description: "家族で楽しめる50型4Kテレビ。人気の動画配信サービスもリモコンひとつで。",
    reviews: [
      { author: "家族で映画", rating: 5, date: "2026-02-09", family: true, title: "きれい", body: "この価格で4Kは満足度高い。" },
      { author: "買い替え", rating: 4, date: "2026-01-11", title: "十分", body: "動画アプリがサクサク。" },
    ],
  },
  {
    id: "a-tv-32",
    name: "A社 ハイビジョン液晶テレビ 32型",
    brand: "own",
    maker: "A社",
    category: "tv",
    price: 32800,
    rating: 4.2,
    reviewCount: 92,
    stock: 33,
    warrantyYears: 1,
    releaseDate: "2025-10-12",
    popularity: 16,
    tags: ["single"],
    scenes: ["single", "new-life"],
    specs: [
      { label: "画面サイズ", value: "32V型" },
      { label: "解像度", value: "ハイビジョン（1366×768）" },
      { label: "チューナー", value: "地上/BS/CS" },
      { label: "接続", value: "HDMI×2" },
    ],
    highlights: ["一人暮らし・寝室に手頃な32型", "軽量で設置ラク"],
    description: "ワンルームや寝室にちょうどいいコンパクトテレビ。",
    reviews: [
      { author: "寝室用", rating: 4, date: "2026-01-28", title: "ちょうどいい", body: "サイズも価格も満足。" },
    ],
  },
  {
    id: "s-tv-65",
    name: "ソニカ 有機ELテレビ 65型 SK-OLED65",
    brand: "other",
    maker: "ソニカ",
    category: "tv",
    price: 268000,
    rating: 4.7,
    reviewCount: 84,
    stock: 5,
    warrantyYears: 1,
    releaseDate: "2025-09-05",
    popularity: 14,
    tags: ["family"],
    scenes: ["family"],
    specs: [
      { label: "画面サイズ", value: "65V型" },
      { label: "パネル", value: "有機EL" },
      { label: "解像度", value: "4K" },
      { label: "HDR", value: "Dolby Vision対応" },
    ],
    highlights: ["他社の高画質有機EL", "映画館のような黒"],
    description: "他社ブランドの大型有機ELテレビ。圧倒的な高画質。",
    reviews: [
      { author: "映画マニア", rating: 5, date: "2026-01-02", family: true, title: "最高", body: "黒の表現が素晴らしい。" },
    ],
  },

  // ───────── パソコン ─────────
  {
    id: "a-laptop-14",
    name: "A社 ノートパソコン 14型 軽量モバイル",
    brand: "own",
    maker: "A社",
    category: "laptop",
    price: 89800,
    listPrice: 99800,
    rating: 4.3,
    reviewCount: 103,
    stock: 22,
    warrantyYears: 1,
    releaseDate: "2026-01-05",
    popularity: 9,
    tags: ["single", "time-saving"],
    scenes: ["single", "new-life", "dual-income"],
    specs: [
      { label: "画面サイズ", value: "14型（フルHD）" },
      { label: "CPU", value: "省電力8コア" },
      { label: "メモリ / ストレージ", value: "16GB / SSD512GB" },
      { label: "重量", value: "約1.18kg" },
    ],
    highlights: ["持ち運びやすい1.18kg", "在宅・学業にちょうどいい性能", "コスパの良い自社モデル"],
    description: "通学・在宅ワークに使いやすい軽量ノート。バッテリーも長持ち。",
    reviews: [
      { author: "大学生", rating: 4, date: "2026-02-14", title: "軽くて快適", body: "持ち運びがラク。動作も十分。" },
    ],
  },
  {
    id: "v-laptop-15",
    name: "ヴェルト ノートパソコン 15型 VL-15Pro",
    brand: "other",
    maker: "ヴェルト",
    category: "laptop",
    price: 128000,
    rating: 4.4,
    reviewCount: 67,
    stock: 10,
    warrantyYears: 1,
    releaseDate: "2025-08-20",
    popularity: 19,
    tags: ["family"],
    scenes: ["family"],
    specs: [
      { label: "画面サイズ", value: "15.6型（フルHD）" },
      { label: "CPU", value: "高性能10コア" },
      { label: "メモリ / ストレージ", value: "16GB / SSD1TB" },
      { label: "重量", value: "約1.7kg" },
    ],
    highlights: ["他社の高性能モデル", "大容量SSD"],
    description: "他社ブランドのパワフルな15型ノート。",
    reviews: [
      { author: "在宅ワーク", rating: 4, date: "2025-12-18", title: "快適", body: "サクサク動きます。" },
    ],
  },

  // ───────── ゲーム ─────────
  {
    id: "g-console",
    name: "ナイン 据置ゲーム機 スタンダードセット",
    brand: "other",
    maker: "ナイン",
    category: "game",
    price: 49800,
    rating: 4.8,
    reviewCount: 312,
    stock: 3,
    warrantyYears: 1,
    releaseDate: "2025-11-01",
    popularity: 20,
    tags: ["family"],
    scenes: ["family", "childcare"],
    specs: [
      { label: "タイプ", value: "据置型ゲーム機" },
      { label: "ストレージ", value: "1TB" },
      { label: "付属", value: "コントローラ1個" },
      { label: "出力", value: "4K対応" },
    ],
    highlights: ["人気の据置ゲーム機", "家族でも楽しめる"],
    description: "他社ブランドの人気ゲーム機。週末の家族の時間に。",
    reviews: [
      { author: "ゲーム好き家族", rating: 5, date: "2026-02-01", family: true, title: "家族で楽しんでます", body: "週末はみんなで対戦。" },
    ],
  },
  {
    id: "a-gamepad",
    name: "A社 ワイヤレスコントローラ",
    brand: "own",
    maker: "A社",
    category: "game",
    price: 5980,
    rating: 4.0,
    reviewCount: 58,
    stock: 64,
    warrantyYears: 1,
    releaseDate: "2025-12-05",
    popularity: 24,
    tags: ["single"],
    scenes: ["single"],
    specs: [
      { label: "接続", value: "ワイヤレス（低遅延）" },
      { label: "バッテリー", value: "連続20時間" },
      { label: "対応", value: "主要据置機・PC" },
      { label: "重量", value: "210g" },
    ],
    highlights: ["手頃な自社コントローラ", "低遅延ワイヤレス"],
    description: "コスパの良い自社ブランドのワイヤレスコントローラ。",
    reviews: [
      { author: "サブ機用", rating: 4, date: "2026-01-09", title: "十分", body: "この価格なら満足。" },
    ],
  },
];

// ───────── データ取得ヘルパー ─────────

/** 自社ブランドを優先する並び替えキー（小さいほど上位） */
function ownFirstKey(p: Product): number {
  return (p.brand === "own" ? 0 : 1000) + p.popularity;
}

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProducts(ids: string[]): Product[] {
  return ids.map((id) => getProduct(id)).filter((p): p is Product => Boolean(p));
}

/** 自社ブランド商品（人気順） */
export function ownBrandProducts(): Product[] {
  return products
    .filter((p) => p.brand === "own")
    .sort((a, b) => a.popularity - b.popularity);
}

/** ファミリー向け商品（自社優先） */
export function familyProducts(): Product[] {
  return products
    .filter((p) => p.tags.includes("family"))
    .sort((a, b) => ownFirstKey(a) - ownFirstKey(b));
}

/** 人気ランキング */
export function popularProducts(): Product[] {
  return [...products].sort((a, b) => a.popularity - b.popularity);
}

/**
 * 詳細ページ用：類似する自社ブランド商品。
 * 同カテゴリの自社ブランドを優先し、足りなければ同シーンの自社ブランドで補う。
 */
export function similarOwnBrand(product: Product, limit = 3): Product[] {
  const sameCategory = products.filter(
    (p) => p.id !== product.id && p.brand === "own" && p.category === product.category,
  );
  const sameScene = products.filter(
    (p) =>
      p.id !== product.id &&
      p.brand === "own" &&
      p.category !== product.category &&
      p.scenes.some((s) => product.scenes.includes(s)),
  );
  return [...sameCategory, ...sameScene].slice(0, limit);
}

/** 関連商品（同シーンの別カテゴリ、自社優先） */
export function relatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.category !== product.category &&
        p.scenes.some((s) => product.scenes.includes(s)),
    )
    .sort((a, b) => ownFirstKey(a) - ownFirstKey(b))
    .slice(0, limit);
}
