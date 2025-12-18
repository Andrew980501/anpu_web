// 根布局组件 - 定义全局样式、字体和元数据
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

// 配置 Geist Sans 字体（用于正文）
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// 配置 Geist Mono 字体（用于代码/等宽文本）
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 页面元数据配置（用于SEO）
export const metadata: Metadata = {
  title: "Empirse Group - Global Cross-Border E-commerce Logistics Solutions",
  description: "Empirse Group provides professional, efficient, and reliable international logistics services for cross-border e-commerce businesses worldwide",
};

// 根布局组件
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* 语言提供者 - 为整个应用提供国际化支持 */}
        <LanguageProvider>
        {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
