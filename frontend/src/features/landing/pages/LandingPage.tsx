import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
// import FeaturesSection from "../components/FeaturesSection";
// import HowItWorks from "../components/HowItWorks";
// import PortalSection from "../components/PortalSection";
import Footer from "../components/Footer";

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <Navbar />
      <HeroSection />
      {/* <FeaturesSection />
      <HowItWorks />
      <PortalSection /> */}
      <Footer />
    </main>
  );
}
