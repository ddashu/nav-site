import type { Metadata } from "next";
import "./globals.css";
import DynamicBackground from "@/components/DynamicBackground";

export const metadata: Metadata = {
  title: "我的导航 - 个人网址导航系统",
  description: "一个绚丽好看的个人网址导航系统",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="font-sans antialiased">
        <DynamicBackground />
        {children}
      </body>
    </html>
  );
}
