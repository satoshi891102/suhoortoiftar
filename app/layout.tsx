import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "./components/nav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "SuhoorToIftar — Plan Your Ramadan Meals",
  description: "Beautiful meal planning for Ramadan. Plan suhoor and iftar for the whole month, generate grocery lists, and track nutrition during fasting.",
  openGraph: {
    title: "SuhoorToIftar — Plan Your Ramadan Meals",
    description: "Plan suhoor and iftar meals for 30 days of Ramadan. Smart grocery lists. Cultural recipes.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SuhoorToIftar — Ramadan Meal Planner",
    description: "Plan every suhoor and iftar. Smart grocery lists. 30 days of variety.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${jetbrains.variable}`}>
      <body>
        <Nav />
        <main className="pt-14">{children}</main>
      </body>
    </html>
  );
}
