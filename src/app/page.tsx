import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

const AboutSection = dynamic(() => import("@/components/AboutSection"));
const QuoteBand = dynamic(() => import("@/components/QuoteBand"));
const TeamSection = dynamic(() => import("@/components/TeamSection"));
const AchievementsSection = dynamic(() => import("@/components/AchievementsSection"));
const ServicesSection = dynamic(() => import("@/components/ServicesSection"));
const WorkSection = dynamic(() => import("@/components/WorkSection"));
const GetConnectedSection = dynamic(() => import("@/components/GetConnectedSection"));
const ClientsSection = dynamic(() => import("@/components/ClientsSection"));
const ContactSection = dynamic(() => import("@/components/ContactSection"));
const BackToTop = dynamic(() => import("@/components/BackToTop"));

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#121417]">
      {/* Fixed Sticky Header */}
      <Header />

      {/* Main One-Page Section Structure */}
      <main>
        <Hero />
        <div className="below-fold-section">
          <AboutSection />
        </div>
        <div className="below-fold-section">
          <QuoteBand />
        </div>
        <div className="below-fold-section">
          <TeamSection />
        </div>
        <div className="below-fold-section">
          <AchievementsSection />
        </div>
        <div className="below-fold-section">
          <ServicesSection />
        </div>
        <div className="below-fold-section">
          <WorkSection />
        </div>
        <div className="below-fold-section">
          <GetConnectedSection />
        </div>
        <div className="below-fold-section">
          <ClientsSection />
        </div>
        <div className="below-fold-section">
          <ContactSection />
        </div>
      </main>

      {/* Footer & Floating Back-To-Top Button */}
      <Footer />
      <BackToTop />
    </div>
  );
}
