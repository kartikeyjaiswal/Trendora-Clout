import type { Metadata } from "next";
import { DiscoveryClient } from "@/sections/discovery/DiscoveryClient";
import { Reveal } from "@/components/motion/Reveal";
import { Spark } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Discovery — Find verified creators",
  description:
    "Search and filter 12,000+ verified creators by platform, category, audience size and engagement. Open any profile to see Trendora's trust score.",
};

export default function DiscoveryPage() {
  return (
    <div className="relative">
      {/* page glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-radial-fade" />

      <section className="container-px relative pt-36 sm:pt-40">
        <Reveal>
          <span className="eyebrow mb-5">
            <Spark className="h-3 w-3 animate-twinkle" />
            Creator marketplace
          </span>
          <h1 className="max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4rem)] font-semibold leading-[1.04] text-cloud">
            Discover the creators who{" "}
            <span className="text-gradient">move your audience.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-mist/60 sm:text-lg">
            Every profile is verified, scored for authenticity and ranked for fit.
            Filter, compare and request a collaboration in a few clicks.
          </p>
        </Reveal>

        <div className="mt-12 pb-28">
          <DiscoveryClient />
        </div>
      </section>
    </div>
  );
}
