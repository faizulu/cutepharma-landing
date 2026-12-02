import { SiteShell } from "@/components/SiteShell";
import { Hero } from "@/components/Hero";
import { JobCategories } from "@/components/JobCategories";
import { CandidateBenefits } from "@/components/CandidateBenefits";

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <JobCategories />
      <CandidateBenefits />
    </SiteShell>
  );
}
