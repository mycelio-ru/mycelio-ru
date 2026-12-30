import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mycelio",
  description: "Установка Mycelio",
  icons: { icon: "/logos/dark/terra/mycelio-68-symbol.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-theme="dark">
      <head>
        <link rel="stylesheet" href="/css/mycelio.css" />
      </head>
      <body className="mycelio">{children}</body>
    </html>
  );
}
