import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // ⬇️ 改成你的「一人公司」名字 / Rename to your one-person company
  title: "我的一人公司 · My One-Person Company",
  description: "用 AI 一个人也能跑一家公司。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  );
}
