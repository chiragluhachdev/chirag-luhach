import type { Metadata } from "next";
import { Inter, Playfair_Display, Syne } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Nav from "@/components/sections/Nav";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Chirag Luhach | Creative Developer & Product Builder",
  description:
    "Portfolio of Chirag Luhach — I design, build and ship digital products: Evowell Nutrition, Pradanam Sutra, Masti Ki Paathshaala, Chicken Hut and more.",
  openGraph: {
    title: "Chirag Luhach | Creative Developer & Product Builder",
    description: "I design, build and ship digital products — from first sketch to live launch.",
    images: ["/images/projects/evowell.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} ${playfair.variable} antialiased overflow-x-clip`}>
      <body className="bg-black text-white font-sans selection:bg-white selection:text-black overflow-x-clip">
        <CustomCursor />
        <ScrollProgress />
        <Nav />
        <div className="grain" aria-hidden />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
