import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AboutPageContent from "./AboutPageContent";

export const metadata: Metadata = {
  title: "About Us | The Signage Group — 25+ Years of Visual Excellence",
  description:
    "Discover The Signage Group: 25+ years of architectural signage engineering, 60,000 sq.ft integrated manufacturing plant in Delhi NCR, nationwide installation network, leadership visionaries, and advisory board.",
  openGraph: {
    title: "About Us | The Signage Group — 25+ Years of Visual Excellence",
    description:
      "From monumental skyline pylons to fast-track stadium overlays, The Signage Group is India’s turnkey powerhouse for architectural branding, large-format manufacturing, and certified national installations.",
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#121417] text-white flex flex-col justify-between selection:bg-[#F5B82E] selection:text-black">
      <Header />
      <main className="flex-1">
        <AboutPageContent />
      </main>
      <Footer />
    </div>
  );
}
