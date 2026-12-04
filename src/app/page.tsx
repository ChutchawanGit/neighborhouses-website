import { HeroSection } from "@/components/home/hero-section";
import { DifferenceSection } from "@/components/home/difference-section";
import { ServicesSection } from "@/components/home/services-section";
import { ComparisonSection } from "@/components/home/comparison-section";
import { PackagesSection } from "@/components/home/packages-section";
import { ProcessSection } from "@/components/home/process-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { CTASection } from "@/components/home/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <DifferenceSection />
      <ServicesSection />
      <ComparisonSection />
      <PackagesSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
