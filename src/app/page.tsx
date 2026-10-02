import Header from "@/components/Header";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import QuoteBand from "@/components/QuoteBand";
import TeamSection from "@/components/TeamSection";
import AchievementsSection from "@/components/AchievementsSection";
import ServicesSection from "@/components/ServicesSection";
import WorkSection from "@/components/WorkSection";
import GetConnectedSection from "@/components/GetConnectedSection";
import ClientsSection from "@/components/ClientsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#121417]">
      {/* Fixed Sticky Header */}
      <Header />

      {/* Main One-Page Section Structure */}
      <main>
        <Hero />
        <AboutSection />
        <QuoteBand />
        <TeamSection />
        <AchievementsSection />
        <ServicesSection />
        <WorkSection />
        <GetConnectedSection />
        <ClientsSection />
        <ContactSection />
      </main>

      {/* Footer & Floating Back-To-Top Button */}
      <Footer />
      <BackToTop />
    </div>
  );
}
