"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowUpRight, TrendingUp, Target, MousePointerClick, Activity } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Spark } from "@/components/ui/Card";
import { Reveal } from "@/components/motion/Reveal";
import { Counter } from "@/components/motion/Counter";

// Recharts is heavy — load it on the client only, after the section is reached.
const ReachChart = dynamic(() => import("./ReachChart"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full animate-pulse rounded-xl bg-white/[0.03]" />
  ),
});

const metrics = [
  { icon: TrendingUp, label: "Reach", value: 52.4, suffix: "M", decimals: 1 },
  { icon: Target, label: "ROI", value: 421, suffix: "%" },
  { icon: MousePointerClick, label: "Conversions", value: 18.9, suffix: "K", decimals: 1 },
  { icon: Activity, label: "Engagement", value: 7.8, suffix: "%", decimals: 1 },
];

export function AnalyticsPreview() {
  return (
    <Section id="analytics" className="relative overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-teal-glow/[0.06] blur-[120px]" />

      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="mb-5 inline-flex items-center gap-2.5">
            <Spark className="h-3 w-3 animate-twinkle text-teal-glow" />
            <span className="text-[11px] font-medium uppercase tracking-label text-teal-glow/85">
              Proof, not promises
            </span>
          </span>
          <h2 className="text-balance font-display text-display-md font-semibold text-cloud">
            Every rupee, <span className="text-gradient">accounted for.</span>
          </h2>
          <p className="mt-5 max-w-md text-pretty text-lead text-mist/60">
            Watch reach, ROI, conversions and engagement compound in real time.
            No more end-of-campaign mysteries — just a dashboard your CFO will love.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-white/[0.07] bg-ink-50/40 p-4"
              >
                <m.icon className="h-4 w-4 text-teal-glow" />
                <p className="mt-3 font-display text-2xl font-semibold text-cloud">
                  <Counter value={m.value} suffix={m.suffix} decimals={m.decimals ?? 0} />
                </p>
                <p className="text-xs text-mist/45">{m.label}</p>
              </div>
            ))}
          </div>

          <Link
            href="/onboarding"
            className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-teal-glow"
          >
            Get your campaign analytics
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>

        {/* Chart panel */}
        <Reveal direction="left" delay={0.1}>
          <div className="glass rounded-3xl p-5 shadow-card">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-cloud">Reach growth</p>
                <p className="text-xs text-mist/45">Last 9 months · in millions</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-teal-glow/10 px-2.5 py-1 text-xs font-medium text-teal-glow">
                <ArrowUpRight className="h-3 w-3" /> +18.2%
              </span>
            </div>
            <div className="h-64">
              <ReachChart />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
