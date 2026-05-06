import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import Partners from "@/components/Partners";
import LegacySection from "@/components/LegacySection";
import FeaturedWork from "@/components/FeaturedWork";
import OurServices from "@/components/OurServices";
import WhatsNew from "@/components/WhatsNew";
import ReadyToRise from "@/components/ReadyToRise";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen text-white">
      <TopBar />
      <Navbar />
      <HeroSection />
      <Partners />
      <FeaturedWork />
      <OurServices />
      <LegacySection />
      <WhatsNew />
      <ReadyToRise />
      <Footer />
    </main>
  );
}
