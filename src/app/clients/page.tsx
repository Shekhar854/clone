import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ClientsPageContent from "./ClientsPageContent";

export const metadata: Metadata = {
  title: "Clients & Brand Partners | The Signage Group",
  description:
    "Explore the flagship public sector, QSR, automotive, and healthcare brands across India that trust The Signage Group for turnkey visual communication and architectural signage.",
};

export default function ClientsPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#121417] flex flex-col justify-between selection:bg-[#F5B82E] selection:text-black">
      <Header />
      <main className="flex-1">
        <ClientsPageContent />
      </main>
      <Footer />
    </div>
  );
}
