import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "インナーコンパス | 内なる羅針盤を見つけよう",
  description: "AIコーチングと星座占いであなたの内なる羅針盤を見つけるアプリ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="ja">
        <body className={notoSansJP.className}>{children}</body>
      </html>
    </ClerkProvider>
  );
}
