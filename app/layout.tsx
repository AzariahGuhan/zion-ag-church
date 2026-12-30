import type { Metadata, Viewport } from "next";
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#000000",
};
import { Outfit, Montserrat } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollProgress from "@/components/ScrollProgress";
import SwipeBack from "@/components/SwipeBack";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Zion AG Church | Kamarajapuram, Chennai",
  description:
    "Zion AG Church in Kamarajapuram, Sembakkam, Tambaram. Join us for Sunday services, fellowships and prayer, or watch our services online.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${outfit.variable}`}>
      <body className="antialiased">
        <SmoothScroll />
        <ScrollProgress />
        <SwipeBack />
        {children}
      </body>
    </html>
  );
}