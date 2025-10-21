import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Holtwood_One_SC } from "next/font/google";
import "./globals.css";
import LayoutUIProvider from "../components/layouts/LayoutUIProvider";
import { SITE_CONFIG } from "@/config";
import { SWRProvider } from "./swr-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const holtwood = Holtwood_One_SC({
  variable: "--font-holtwood",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.name,
    template: `%s - ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${holtwood.variable} antialiased`}
      >
        <LayoutUIProvider>
          <SWRProvider>{children}</SWRProvider>
        </LayoutUIProvider>
      </body>
    </html>
  );
}
