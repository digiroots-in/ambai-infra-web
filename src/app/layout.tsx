import type { Metadata, Viewport } from "next";
import { Syne } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PageLoader from "@/components/PageLoader";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["400", "600", "700", "800"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F1923",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ambaaiinfra.com"),
  title: {
    default: "Ambaai Infrastructure — Earthwork, Road & Civil Contractors | Kolhapur, Maharashtra",
    template: "%s | Ambaai Infrastructure",
  },
  description:
    "Ambaai Infrastructure Pvt. Ltd. — 16+ years executing earthwork, canal, dam, road & heavy civil projects across South Maharashtra. Trusted by JSW, DP Jain, SBIPL & more.",
  keywords: [
    "earthwork contractors Kolhapur",
    "road construction Maharashtra",
    "canal work contractors",
    "dam construction",
    "excavation contractors",
    "civil engineering Kolhapur",
    "infrastructure company India",
    "Samruddhi Mahamarg earthwork",
    "NH-10 road work",
    "JSW earthwork contractor",
  ],
  authors: [{ name: "Ambaai Infrastructure Pvt. Ltd." }],
  creator: "Ambaai Infrastructure Pvt. Ltd.",
  publisher: "Ambaai Infrastructure Pvt. Ltd.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Ambaai Infrastructure Pvt. Ltd.",
    title: "Ambaai Infrastructure — Earthwork, Road & Civil Contractors",
    description:
      "16+ years of trusted execution in earthwork, dam, canal, road & civil projects across South Maharashtra. Built on trust, focused on quality.",
    images: [
      {
        url: "/images/hero-roadwork.jpg",
        width: 1200,
        height: 630,
        alt: "Ambaai Infrastructure road embankment project",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ambaai Infrastructure — Earthwork & Civil Contractors",
    description:
      "16+ years executing earthwork, roads, dams & civil works across South Maharashtra. Trusted by major clients.",
    images: ["/images/hero-roadwork.jpg"],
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
    google: undefined, // add your Google Search Console code here
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={syne.variable}>
      <head>
        <link rel="icon" href="data:," />
      </head>
      <body>
        <PageLoader />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
