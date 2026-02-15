import Navbar from './layout/Navbar';
import Footer from './layout/Footer';
import HeroSection from './sections/HeroSection';
import FeaturesSection from './sections/FeaturesSection';
import PlatformCarousel from './sections/PlatformCarousel';
import StatsSection from './sections/StatsSection';
import PricingSection from './sections/PricingSection';
import FAQSection from './sections/FAQSection';
import CTASection from './sections/CTASection';
import AboutSection from './sections/AboutSection';

function Home() {
  return (
    <div className="relative min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <PlatformCarousel />
        <StatsSection />
        <PricingSection />
        <AboutSection />
        <FAQSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
