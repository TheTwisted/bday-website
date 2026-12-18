import type { Metadata } from "next";
import { Edu_VIC_WA_NT_Hand, Noto_Sans_Arabic, Splash } from "next/font/google";
import content from "@/content.json";
import "./globals.css";

const eduHand = Edu_VIC_WA_NT_Hand({
  subsets: ["latin"],
  variable: "--font-edu-hand",
  adjustFontFallback: false,
});

const splash = Splash({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-splash",
  adjustFontFallback: false,
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-noto-arabic",
});

export const metadata: Metadata = {
  title: content.meta.title,
  description: content.meta.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={content.locale}
      className={`${eduHand.variable} ${splash.variable} ${notoSansArabic.variable} h-full snap-y snap-mandatory antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
