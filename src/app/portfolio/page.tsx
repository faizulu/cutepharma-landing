import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PortfolioView } from "@/components/PortfolioView";

export const metadata: Metadata = {
  title: "Who we are - CutePharmaJobs",
  description:
    "Cute Solutions is a Trichy-based pharma recruitment partner founded in 2011. Learn the journey, coverage, therapies, and companies behind CutePharmaJobs.",
};

export default function PortfolioPage() {
  return (
    <SiteShell>
      <PortfolioView />
    </SiteShell>
  );
}
