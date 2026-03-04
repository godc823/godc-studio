import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Godc Studio | AI 视觉设计服务",
  description: "精准，高效，可靠。AI 驱动的商业视觉解决方案，专注电商图像设计，24 小时交付",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
