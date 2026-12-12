import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/sections/hero/HeroSection";
import { InstitutionSection } from "@/components/sections/institution/InstitutionSection";
import { ResearchSpotlight } from "@/components/sections/research/ResearchSpotlight";
import { TestingSection } from "@/components/sections/testing/TestingSection";
import { PrecisionSection } from "@/components/sections/precision/PrecisionSection";
import { HeritageSection } from "@/components/sections/heritage/HeritageSection";
import { LeadershipSection } from "@/components/sections/leadership/LeadershipSection";
import { EducationSection } from "@/components/sections/education/EducationSection";
import { ImpactSection } from "@/components/sections/impact/ImpactSection";
import { CollaborationSection } from "@/components/sections/collaboration/CollaborationSection";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <InstitutionSection />
        <ResearchSpotlight />
        <TestingSection />
        <PrecisionSection />
        <HeritageSection />
        <LeadershipSection />
        <EducationSection />
        <ImpactSection />
        <CollaborationSection />
      </main>
      <SiteFooter />
    </>
  );
}
