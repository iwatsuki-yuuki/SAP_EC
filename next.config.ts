import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ホームディレクトリの別 lockfile を誤検出しないよう、このプロジェクトをルートに固定
  turbopack: {
    root: import.meta.dirname,
  },
};

export default nextConfig;
