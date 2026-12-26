import { SiteShell } from "@/components/SiteShell";
import { Hero } from "@/components/Hero";
import { StatsStrip } from "@/components/StatsStrip";
import { JobCategories } from "@/components/JobCategories";
import { HowItWorks } from "@/components/HowItWorks";
import { MarketInsights } from "@/components/MarketInsights";
import { CandidateBenefits } from "@/components/CandidateBenefits";
import { HomeTestimonials } from "@/components/HomeTestimonials";

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <StatsStrip />
      <JobCategories />
      <HowItWorks />
      <MarketInsights />
      <CandidateBenefits />
      <HomeTestimonials />
    </SiteShell>
  );
}
