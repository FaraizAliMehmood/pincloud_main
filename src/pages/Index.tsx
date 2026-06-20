import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import SpecialBanner from "@/components/SpecialBanner";
import HowItWorks from "@/components/HowItWorks";
import PricingSection from "@/components/PricingSection";
import FAQSection from "@/components/FAQSection";
import ReviewsPage from "@/components/Reviews";
import PartnersPage from "@/components/Partners";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <FeaturesSection />
      <ReviewsPage/>
      <SpecialBanner />
      <PartnersPage/>
      <HowItWorks />
      <PricingSection />
      <FAQSection />
    </div>
  );
};

export default Index;
