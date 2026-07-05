import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import LenisProvider from "./lenis-provider";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://everest.example.com";

export const viewport: Viewport = {
  themeColor: "#f6f1e8",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Everest — Find senior software teams, fast",
  description:
    "Match with vetted senior teams for product builds, modernization, and rescue projects — without the noise.",
  applicationName: "Everest",
  authors: [{ name: "Everest" }],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Everest — Find senior software teams, fast",
    description:
      "Match with vetted senior teams for product builds, modernization, and rescue projects.",
    type: "website",
    url: SITE_URL,
    siteName: "Everest",
  },
  twitter: {
    card: "summary_large_image",
    title: "Everest — Find senior software teams, fast",
    description:
      "Match with vetted senior teams for product builds, modernization, and rescue projects.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
