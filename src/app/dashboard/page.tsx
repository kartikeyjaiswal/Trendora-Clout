import type { Metadata } from "next";
import { DashboardClient } from "@/sections/dashboard/DashboardClient";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Spark } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Dashboard — Investor-grade campaign analytics",
  description:
    "A live preview of the Trendora Clout command center: reach, ROI, conversions, audience analytics, campaign timelines and a real-time collaboration feed.",
};

export default function DashboardPage() {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[26rem] bg-radial-fade" />

      <section className="container-px relative pt-36 pb-28 sm:pt-40">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow">
              <Spark className="h-3 w-3 animate-twinkle" />
              Command center
            </span>
            <Badge tone="teal">Live demo</Badge>
          </div>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.4rem,5.5vw,4rem)] font-semibold leading-[1.04] text-cloud">
            The dashboard that makes{" "}
            <span className="text-gradient">budgets defensible.</span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-mist/60 sm:text-lg">
            Reach, ROI, conversions and audience insight in one investor-ready
            view. This is a preview of the Trendora Clout workspace.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <DashboardClient />
        </Reveal>
      </section>
    </div>
  );
}
