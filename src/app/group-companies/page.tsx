import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GroupCompaniesContent from "./GroupCompaniesContent";

export const metadata: Metadata = {
  title: "Group Companies | The Signage Group Ecosystem",
  description:
    "Explore The Signage Group’s 6 specialized operating divisions: Signage India Pvt. Ltd., PromoCare, Start Retail, Shock Innovation, Asilo, and Robotics. Turnkey architectural signage, smart IoT illumination, and nationwide execution.",
  openGraph: {
    title: "Group Companies | The Signage Group Ecosystem",
    description:
      "Explore The Signage Group’s 6 operating entities: Signage India Pvt. Ltd., PromoCare, Start Retail, Shock Innovation, Asilo, and Robotics.",
  },
};

export default function GroupCompaniesPage() {
  return (
    <div className="min-h-screen bg-[#121417] text-white flex flex-col justify-between selection:bg-[#F5B82E] selection:text-black">
      <Header />
      <main className="flex-1">
        <GroupCompaniesContent />
      </main>
      <Footer />
    </div>
  );
}
