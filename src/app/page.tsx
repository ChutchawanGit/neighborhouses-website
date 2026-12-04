import { HeroSection } from "@/components/home/hero-section";
import { DifferenceSection } from "@/components/home/difference-section";
import { ServicesSection } from "@/components/home/services-section";
import { PackagesSection } from "@/components/home/packages-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <DifferenceSection />
      <ServicesSection />
      <PackagesSection />
      <TestimonialsSection />
    </>
  );
}
