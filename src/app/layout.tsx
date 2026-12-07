import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, JetBrains_Mono, Inter, Caveat } from "next/font/google";
import { EVENT } from "@/config/event";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--f-serif" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--f-script" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "600"], variable: "--f-mono" });
const sans = Inter({ subsets: ["latin"], variable: "--f-sans" });
const hand = Caveat({ subsets: ["latin"], weight: ["400", "600"], variable: "--f-hand" });

export const metadata: Metadata = {
  metadataBase: new URL(EVENT.siteUrl),
  title: `You're invited — ${EVENT.graduate.fullName} · Class of ${EVENT.graduate.classOf}`,
  description: `${EVENT.theme.title}: celebrate ${EVENT.graduate.fullName}'s ${EVENT.graduate.degree} graduation.`,
};

export const viewport: Viewport = { themeColor: "#070B1F" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${script.variable} ${mono.variable} ${sans.variable} ${hand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
