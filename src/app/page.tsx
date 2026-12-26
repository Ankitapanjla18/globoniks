import { HeroSection } from "@/components/sections/HeroSection";
import { BrandMarquee } from "@/components/sections/BrandMarquee";
import { ServicesIndex } from "@/components/sections/ServicesIndex";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { ProcessStrip } from "@/components/sections/ProcessStrip";
import { ProductsStrip } from "@/components/sections/ProductsStrip";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FoundersBand } from "@/components/sections/FoundersBand";

/*
 * Landing page (redesign 2026-10-04). The order is an argument:
 * claim + live proof (hero) -> the brands running on our software
 * (carousel, 2026-12-26) -> what we build, each with proof -> the work,
 * open it -> how a project runs -> our own platforms -> client words (when
 * they exist) -> who you deal with. Mentorship is deliberately not on the
 * landing page (owner, 2026-12-25): it is reachable from the footer only. Organization and WebSite
 * schema come from the root layout.
 */
export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <HeroSection />
      <BrandMarquee />
      <ServicesIndex />
      <FeaturedProjectsSection />
      <ProcessStrip />
      <ProductsStrip />
      <TestimonialsSection />
      <FoundersBand />
    </div>
  );
}
