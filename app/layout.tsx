import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
