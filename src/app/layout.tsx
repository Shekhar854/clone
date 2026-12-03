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
  metadataBase: new URL("https://signage-group.vercel.app"),
  title: "The Signage Group — Giving Life to Ideas | Event Signage & Visual Communication",
  description:
    "For over 25 years, leading international & domestic brands trust The Signage Group for high-standard event signage, wayfinding, retail POS, OOH solutions, and custom printing.",
  openGraph: {
    title: "The Signage Group — Giving Life to Ideas",
    description:
      "Turnkey visual communication, architectural signage, event branding, retail POS, and urban beautification across India.",
    url: "https://signage-group.vercel.app",
    siteName: "The Signage Group",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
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
