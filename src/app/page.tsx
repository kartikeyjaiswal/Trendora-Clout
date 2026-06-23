import { Hero } from "@/sections/home/Hero";
import { Problem } from "@/sections/home/Problem";
import { HowItWorks } from "@/sections/home/HowItWorks";
import { CreatorShowcase } from "@/sections/home/CreatorShowcase";
import { AnalyticsPreview } from "@/sections/home/AnalyticsPreview";
import { Testimonials } from "@/sections/home/Testimonials";
import { FinalCTA } from "@/sections/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <CreatorShowcase />
      <AnalyticsPreview />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
