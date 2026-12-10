import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shynly — Professional Home Cleaning in Dallas",
  description: "Vetted, experienced cleaners. Transparent pricing. Book in minutes — no contracts, no surprises. Serving Dallas, TX.",
  keywords: "home cleaning Dallas, house cleaning service Dallas TX, professional cleaners Dallas",
  openGraph: {
    title: "Shynly — Professional Home Cleaning in Dallas",
    description: "Vetted cleaners. Flat-rate pricing. Book in minutes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
