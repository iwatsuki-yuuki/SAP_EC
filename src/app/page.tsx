import { Hero } from "@/components/home/hero";
import { CategoryStrip } from "@/components/home/category-strip";
import { SceneNav } from "@/components/home/scene-nav";
import { BrandFeature } from "@/components/home/brand-feature";
import { FamilyFeature } from "@/components/home/family-feature";
import { Ranking } from "@/components/home/ranking";
import { SupportSection } from "@/components/home/support-section";
import { MemberBenefits } from "@/components/home/member-benefits";

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryStrip />
      <SceneNav />
      <BrandFeature />
      <FamilyFeature />
      <Ranking />
      <SupportSection />
      <MemberBenefits />
    </>
  );
}
