import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-provider";
import { LenisProvider } from "@/providers/lenis-provider";
import { QueryProvider } from "@/providers/query-provider";
import { NoiseLayer } from "@/components/background/noise-layer";
import { AnimatedGrid } from "@/components/background/animated-grid";
import { GlobalBackgroundEngine } from "@/components/background/global-background-engine";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#020617",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://netsentry-ai.vercel.app"
  ),
  title: {
    default: "NetSentry AI — Enterprise Security Keynote & Explainable Intrusion Detection",
    template: "%s | NetSentry AI Enterprise",
  },
  description:
    "Explore the lifecycle of a cyber attack. NetSentry AI integrates local-first XGBoost DPI classification, exact SHAP causal explainability, and Prophet 60-period traffic forecasting for modern SOCs.",
  keywords: [
    "NetSentry AI",
    "Cybersecurity",
    "SHAP Explainable AI",
    "XGBoost IDS",
    "Facebook Prophet",
    "SOC Intelligence",
    "CICIDS2017 Benchmark",
    "Network Topology Mesh",
  ],
  authors: [{ name: "NetSentry Engineering Team" }],
  creator: "NetSentry AI Open-Source Project",
  publisher: "NetSentry AI",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://netsentry-ai.vercel.app",
    siteName: "NetSentry AI Enterprise Security Keynote",
    title: "NetSentry AI — From Detection to Prediction. Built for the Modern SOC.",
    description:
      "Sub-millisecond XGBoost classification, exact SHAP causal attribution, and 60-period Prophet traffic forecasting.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NetSentry AI Control Center Keynote Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NetSentry AI — Enterprise Security Keynote & Explainable IDS",
    description:
      "Sub-millisecond XGBoost DPI classification, SHAP causal attribution, and Prophet 60-period forecasting.",
    images: ["/og-image.png"],
    creator: "@NetSentryAI",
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
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[#020617] text-slate-50 selection:bg-sky-500/30 selection:text-sky-200">
        <QueryProvider>
          <ThemeProvider>
            <LenisProvider>
              {/* Film Grain Noise Texture preventing OLED banding */}
              <NoiseLayer />

              {/* Asymmetric 12-Column Perspective Grid & Volumetric Glow */}
              <AnimatedGrid />

              {/* 60 FPS Canvas Particle & Network Node Engine */}
              <GlobalBackgroundEngine />

              {/* Global Navigation */}
              <Navbar />

              {/* Main Keynote Content Stream */}
              <main className="relative z-20 w-full min-h-screen flex flex-col">{children}</main>

              {/* Global Footer */}
              <div className="relative z-20 w-full">
                <Footer />
              </div>
            </LenisProvider>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
