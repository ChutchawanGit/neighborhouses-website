import { HeroSection } from "@/components/home/hero-section";
import { ExplodedHouseSection } from "@/components/home/exploded-house-section";
import { FrameworkGridSection } from "@/components/home/framework-grid-section";
import { PlaygroundSection } from "@/components/home/playground-section";
import { PackagesSection } from "@/components/home/packages-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ExplodedHouseSection />
      <FrameworkGridSection />
      <PlaygroundSection />
      <PackagesSection />
      <TestimonialsSection />
    </>
  );
}
