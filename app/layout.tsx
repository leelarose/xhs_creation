import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "展签｜现场种草与兑奖",
  description: "为展商打造的现场小红书内容生成、任务验证与礼品核销工具。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
