import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Arabic, Amiri, Cairo } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
});

// Amiri Quran font - using Amiri as it's the closest available on Google Fonts
// Amiri is specifically designed for Quranic text
const amiriQuran = Amiri({
  variable: "--font-amiri-quran",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "القرآن الكريم | The Holy Quran",
  description:
    "اقرأ واستمع إلى القرآن الكريم online | Read and listen to the Holy Quran online. Browse all 114 Surahs with beautiful Arabic typography.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoSansArabic.variable} ${amiri.variable} ${amiriQuran.variable} ${cairo.variable} min-h-screen bg-slate-950 text-slate-50 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
