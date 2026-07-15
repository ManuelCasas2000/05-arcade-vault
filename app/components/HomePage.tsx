import { HeroSection } from "./HeroSection";
import { FeaturesSection } from "./FeaturesSection";
import { GamesPreviewSection } from "./GamesPreviewSection";
import { StatsSection } from "./StatsSection";
import { ActivitySection } from "./ActivitySection";
import { PricingSection } from "./PricingSection";
import { FinalCTASection } from "./FinalCTASection";

export function HomePage() {
  return (
    <div className="fade-in">
      <HeroSection />
      <FeaturesSection />
      <GamesPreviewSection />
      <StatsSection />
      <ActivitySection />
      <PricingSection />
      <FinalCTASection />
    </div>
  );
}
