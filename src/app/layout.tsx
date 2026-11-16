import type { Metadata } from "next";
import { Oswald, Roboto } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Signage Group — Giving Life to Ideas | Event Signage & Visual Communication",
  description:
    "For over 25 years, leading international & domestic brands trust The Signage Group for high-standard event signage, wayfinding, retail POS, OOH solutions, and custom printing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${roboto.variable} scroll-smooth antialiased`}
    >
      <body className="bg-[#121417] text-white font-roboto selection:bg-[#F5B82E] selection:text-black">
        {children}
      </body>
    </html>
  );
}
