import type { Metadata, Viewport } from "next";
import Image from "next/image";
import { Great_Vibes, Playfair_Display, Quicksand } from "next/font/google";
import "./globals.css";

const script = Great_Vibes({ weight: "400", subsets: ["latin", "vietnamese"], variable: "--font-great-vibes" });
const serif = Playfair_Display({ subsets: ["latin", "vietnamese"], style: ["normal", "italic"], variable: "--font-playfair" });
const sans = Quicksand({ subsets: ["latin", "vietnamese"], variable: "--font-quicksand" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#f6ece4",
};

// Địa chỉ thật của trang, để ảnh xem trước hiện đúng khi gửi link qua Zalo, Facebook
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Lễ Vu Quy - Ngọc Trâm & Lương Huy | Thiệp cưới online",
  description: "Thiệp cưới Lễ Vu Quy của Bùi Huỳnh Ngọc Trâm & Nguyễn Lương Huy. Trân trọng kính mời quý khách tới chung vui!",
  keywords: ["thiệp cưới online", "Lễ Vu Quy", "Ngọc Trâm Lương Huy", "thiệp cưới 42", "Cinelove"],
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Lễ Vu Quy - Huy & Trâm",
  },
  openGraph: {
    title: "Lễ Vu Quy - Ngọc Trâm & Lương Huy",
    description: "Trân trọng kính mời bạn đến chung vui cùng gia đình chúng tôi!",
    images: [
      {
        url: "/assets/og-tram-huy.jpg",
        width: 1200,
        height: 630,
        alt: "Lễ Vu Quy Ngọc Trâm & Lương Huy",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${script.variable} ${serif.variable} ${sans.variable}`}>
      <head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover"
        />
        {/* Fullscreen Mobile Web App Standalone Meta Tags */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#f6ece4" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                if ('scrollRestoration' in history) {
                  history.scrollRestoration = 'manual';
                }
                window.scrollTo(0, 0);
              }
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-wedding-sand text-wedding-text flex justify-center selection:bg-wedding-rose selection:text-white antialiased">
        <div
          className="w-full max-w-[500px] min-h-screen relative overflow-x-clip shadow-soft flex flex-col justify-between"
          style={{
            backgroundImage: "url('/assets/hoatiet/background_all.webp')",
            backgroundRepeat: "repeat",
            backgroundSize: "500px auto",
          }}
        >
          {/* 1. HOẠ TIẾT ĐỈNH THIỆP (Hero Crest) - Tràn đều ra viền trái và phải, top -40px */}
          <div
            id="layout-hero-crest"
            className="w-full relative -top-[40px] -mb-[40px] aspect-[660/378] pointer-events-none select-none z-0 drop-shadow-xs flex-shrink-0"
            style={{ top: "-40px" }}
          >
            <Image
              src="/assets/hoatiet/hero-removebg-preview.webp"
              alt="Wedding Header Crest"
              fill
              priority
              className="object-cover object-top"
            />
          </div>

          {/* Nội dung chính của thiệp cưới */}
          <div className="w-full flex-1">
            {children}
          </div>

          {/* 2. HOẠ TIẾT ĐÁY THIỆP (End Flourish) - Đưa ra ngoài layout tổng, z-index dưới welcome */}
          <div
            id="layout-end-flourish"
            className="w-full relative aspect-[660/378] mt-2 pointer-events-none select-none z-0 drop-shadow-xs flex-shrink-0"
          >
            <Image
              src="/assets/hoatiet/end_bg_crop-removebg-preview.webp"
              alt="Wedding Footer Flourish"
              fill
              priority
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </body>
    </html>
  );
}
