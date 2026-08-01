import type { Metadata } from "next";
import { Press_Start_2P } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press",
  display: "swap",
});

export const metadata: Metadata = {
  title: "林一一 · 我的名片",
  description: "我的个人数字名片页（像素风施工中）",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={pressStart.variable}>
      <body>{children}</body>
    </html>
  );
}
