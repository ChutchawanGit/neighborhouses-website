import type { Metadata } from "next";
import "./globals.css";
import ClientBody from "./ClientBody";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PageEffects } from "@/components/layout/page-effects";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/neighborhouses-website';
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://chutchawangit.github.io/neighborhouses-website/';

export const metadata: Metadata = {
  title: "Neighbor Houses — Architectural Smart Home Engineering",
  description: "ออกแบบและติดตั้งระบบบ้านอัจฉริยะมาตรฐานวิศวกรรมสถาปัตยกรรม KNX, Matter และ Apple HomeKit พร้อมรับประกัน On-Site สูงสุด 5 ปี",
  generator: "Next.js",
  applicationName: "Neighbor Houses",
  keywords: ["luxury smart home", "home automation", "KNX", "Matter", "smart lighting", "security system", "ติดตั้ง smart home", "บ้านอัจฉริยะ"],
  authors: [{ name: "Neighbor Houses Engineering Co., Ltd." }],
  creator: "Neighbor Houses Engineering",
  publisher: "Neighbor Houses Engineering",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Neighbor Houses — Architectural Smart Home Engineering",
    description: "ออกแบบและติดตั้งระบบบ้านอัจฉริยะมาตรฐานวิศวกรรมสถาปัตยกรรม ทำงานเสถียรแบบ Local-First ไร้ค่าบริการรายเดือน",
    url: siteUrl,
    siteName: 'Neighbor Houses',
    locale: 'th_TH',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Neighbor Houses — Architectural Smart Home Engineering",
    description: "ออกแบบและติดตั้งระบบบ้านอัจฉริยะมาตรฐานวิศวกรรมสถาปัตยกรรม ครบวงจร",
  },
  icons: {
    icon: [
      { url: `${basePath}/favicon.svg`, type: 'image/svg+xml' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className="scroll-smooth" style={{ colorScheme: "light" }}>
      <head>
        <meta name="color-scheme" content="light only" />
      </head>
      <ClientBody>
        <div className="relative min-h-screen bg-[#F4F1E9] text-[#2B2B26] selection:bg-[#E5E3BC] selection:text-[#162A2B] flex flex-col">
          <Header />
          <main className="flex-1 flex flex-col">
            <PageEffects>{children}</PageEffects>
          </main>
          <Footer />
        </div>
      </ClientBody>
    </html>
  );
}
