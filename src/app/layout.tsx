import type { Metadata } from "next";
import "./globals.css";
import { ConfigProvider } from "antd";
import zhCN from 'antd/locale/zh_CN';

export const metadata: Metadata = {
  title: "SAW School Management System",
  description: "School management system for SAW",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ConfigProvider locale={zhCN}>
          {children}
        </ConfigProvider>
      </body>
    </html>
  );
}
