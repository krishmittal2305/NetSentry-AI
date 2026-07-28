import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-provider";
import { LenisProvider } from "@/providers/lenis-provider";
import { QueryProvider } from "@/providers/query-provider";
import { AnimatedGrid } from "@/components/background/animated-grid";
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
    default: "NetSentry AI — Explainable Network Intrusion Detection",
    template: "%s | NetSentry AI",
  },
  description:
    "Sub-millisecond threat detection powered by XGBoost, SHAP explainability, and Prophet forecasting. Built for modern Security Operations Centers.",
  keywords: [
    "NetSentry AI",
    "Cybersecurity",
    "SHAP Explainable AI",
    "XGBoost IDS",
    "Network Security",
    "SOC Intelligence",
    "Intrusion Detection",
  ],
  authors: [{ name: "NetSentry AI Team" }],
  creator: "NetSentry AI",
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
    siteName: "NetSentry AI",
    title: "NetSentry AI — Detect. Explain. Predict.",
    description:
      "Sub-millisecond XGBoost classification, SHAP causal attribution, and Prophet traffic forecasting for enterprise SOCs.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NetSentry AI Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NetSentry AI — Detect. Explain. Predict.",
    description:
      "Sub-millisecond threat detection with explainable AI for enterprise networks.",
    images: ["/og-image.png"],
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
      <body className="min-h-screen bg-[#020617] text-slate-50">
        <QueryProvider>
          <ThemeProvider>
            <LenisProvider>
              {/* Subtle architectural grid — no heavy canvas or noise */}
              <AnimatedGrid />

              {/* Global Navigation */}
              <Navbar />

              {/* Page Content */}
              <main className="relative z-20 w-full min-h-screen flex flex-col">
                {children}
              </main>

              {/* Footer */}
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
