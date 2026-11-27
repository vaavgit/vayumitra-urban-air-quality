import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VayuMitra – India's Urban Air Quality Copilot",
  description:
    "Real-time air quality assistant for Indian households. Get personalized low-emission routines, indoor air quality hacks, and sustainable commute alternatives powered by Gemini AI.",
  keywords: "air quality, AQI, India, pollution, PM2.5, Delhi, smog, clean air",
  openGraph: {
    title: "VayuMitra – Urban Air Quality Copilot",
    description: "Real-time AQI + AI-powered action plans for Indian families",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#faf9f6] text-slate-900 antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:px-4 focus:py-3 focus:bg-white focus:text-slate-900 focus:border focus:border-slate-300 focus:rounded-lg focus:shadow-lg focus:top-2 focus:left-2 focus:font-bold"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
