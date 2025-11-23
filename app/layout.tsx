import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Arabic, Amiri, Cairo } from "next/font/google";
import Script from "next/script";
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

const dedicationText = `هذا العمل خالص لوجه الله تعالى، وصدقة جارية على روح المرحومة بإذن الله تعالى / فايزه محمد حسن. نسأل الله أن يتقبلها قبولاً حسناً، ويجعل القرآن نوراً لها في قبرها وشفيعاً لها يوم القيامة. اللهم اغفر لها وارحمها، وعافها واعف عنها، وأكرم نزلها ووسع مدخلها. اللهم اجعل قبرها روضة من رياض الجنة ولا تجعله حفرة من حفر النار. آمـــــــــين. فضلاً، لا تنسوها من صالح دعواتكم وإهدائها الفاتحة.`;

export const metadata: Metadata = {
  title: "القرآن الكريم | The Holy Quran",
  description: dedicationText,
  keywords: [
    "القرآن الكريم",
    "Quran",
    "Holy Quran",
    "قرآن كريم",
    "قراءة القرآن",
    "استماع القرآن",
    "Quran online",
    "Quran recitation",
    "فايزه محمد حسن",
    "صدقة جارية"
  ],
  authors: [{ name: "Quran App" }],
  creator: "Quran App",
  publisher: "Quran App",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://your-domain.com"), // سيتم تحديثه عند الرفع
  alternates: {
    canonical: "/",
    languages: {
      "ar": "/",
      "en": "/",
    },
  },
  openGraph: {
    title: "القرآن الكريم | The Holy Quran",
    description: dedicationText,
    url: "https://your-domain.com", // سيتم تحديثه عند الرفع
    siteName: "القرآن الكريم",
    locale: "ar",
    type: "website",
    images: [
      {
        url: "/og-image.jpg", // يمكن إضافة صورة لاحقاً
        width: 1200,
        height: 630,
        alt: "القرآن الكريم",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "القرآن الكريم | The Holy Quran",
    description: dedicationText,
    images: ["/og-image.jpg"], // يمكن إضافة صورة لاحقاً
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // يمكن إضافة verification codes لاحقاً
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "القرآن الكريم | The Holy Quran",
    "description": dedicationText,
    "url": "https://your-domain.com", // سيتم تحديثه عند الرفع
    "inLanguage": ["ar", "en"],
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://your-domain.com/?search={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <html lang="ar" dir="rtl" className="dark">
      <head>
        <meta name="theme-color" content="#0f172a" />
        <meta name="msapplication-TileColor" content="#0f172a" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoSansArabic.variable} ${amiri.variable} ${amiriQuran.variable} ${cairo.variable} min-h-screen bg-slate-950 text-slate-50 antialiased`}
      >
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
