import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import CookieBanner from "./components/CookieBanner";

// Same two Google Fonts the original static pages loaded via <link> tags
// (Cormorant Garamond for display type, DM Sans for body text), now self-hosted
// by Next.js instead of fetched from fonts.googleapis.com at request time.
const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-display-raw",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-body-raw",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "SEVTEX — Everyday Clothing",
  description: "Thoughtfully made everyday clothing — menswear, womenswear and footwear.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${dmSans.variable}`}>
      <body>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
