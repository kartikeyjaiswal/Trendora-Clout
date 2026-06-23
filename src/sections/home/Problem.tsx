"use client";

import { motion } from "framer-motion";
import type { ElementType } from "react";
import {
  UserX,
  SearchX,
  LineChart,
  ArrowRight,
  ShieldCheck,
  BadgeCheck,
  Building2,
  TrendingUp,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Stagger } from "@/components/motion/Reveal";
import { Spark } from "@/components/ui/Card";
import { cn, EASE } from "@/lib/utils";

const problems = [
  {
    icon: UserX,
    title: "Fake followers everywhere",
    body: "Up to 40% of influencer audiences are bots or bought. Brands pay for reach that was never real.",
    stat: "40%",
    statLabel: "audiences inflated",
  },
  {
    icon: SearchX,
    title: "Discovery is guesswork",
    body: "Endless DMs, spreadsheets and gut feel. The right creator for your brand stays invisible.",
    stat: "63%",
    statLabel: "mismatched partnerships",
  },
  {
    icon: LineChart,
    title: "No way to track impact",
    body: "Campaigns end and nobody can prove the ROI. Budgets get cut because results stay fuzzy.",
    stat: "0",
    statLabel: "attribution clarity",
  },
];

type Trust = {
  icon: ElementType;
  label: string;
  value: string;
  sub: string;
  bar?: number;
  indent: string;
};

const trust: Trust[] = [
  {
    icon: BadgeCheck,
    label: "Creator verified",
    value: "96%",
    sub: "Authenticity score",
    bar: 96,
    indent: "lg:ml-0",
  },
  {
    icon: Building2,
    label: "Brands onboarded",
    value: "500+",
    sub: "12 live campaigns",
    indent: "lg:ml-10",
  },
  {
    icon: TrendingUp,
    label: "Avg ROAS",
    value: "4.5×",
    sub: "Across paid campaigns",
    indent: "lg:ml-5",
  },
];

export function Problem() {
  return (
    <Section id="problem">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_minmax(0,30rem)] lg:gap-16">
        <SectionHeader
          eyebrow="The broken middle"
          title={
            <>
              Influencer marketing today{" "}
              <span className="italic text-mist/40">is broken.</span>
            </>
          }
          lead="The creator economy is worth billions — yet most brand–creator collaborations still run on bots, blind discovery and zero accountability."
        />

        <TrustCascade />
      </div>

      <Stagger className="mt-16 border-t border-white/[0.07]">
        {problems.map((p) => (
          <Stagger.Item key={p.title}>
            <div className="group grid grid-cols-1 items-start gap-5 border-b border-white/[0.07] py-8 transition-colors duration-300 hover:bg-white/[0.015] md:grid-cols-[auto_1fr_auto] md:gap-10 md:px-2">
              {/* icon */}
              <div className="flex items-center md:w-20">
                <span className="grid h-12 w-12 place-items-center rounded-xl border border-rose-500/15 bg-rose-500/[0.05] text-rose-400/90 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <p.icon className="h-5 w-5" />
                </span>
              </div>

              {/* title + body */}
              <div className="max-w-xl">
                <h3 className="text-heading font-semibold text-cloud">{p.title}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-mist/55">
                  {p.body}
                </p>
              </div>

              {/* stat */}
              <div className="text-left md:text-right">
                <span className="block font-display text-4xl font-semibold tabular-nums text-rose-300/90">
                  {p.stat}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-mist/40">
                  {p.statLabel}
                </span>
              </div>
            </div>
          </Stagger.Item>
        ))}
      </Stagger>

      {/* Transition to solution */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative mt-8 overflow-hidden rounded-3xl border border-teal-glow/20 bg-teal-sheen p-8 sm:p-10"
      >
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-teal-glow/10 blur-3xl" />
        <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal-glow/15 text-teal-glow ring-1 ring-teal-glow/30">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <p className="eyebrow mb-2">Enter Trendora Clout</p>
              <h3 className="max-w-xl font-display text-2xl font-semibold leading-snug text-cloud sm:text-3xl">
                Verified audiences. Intelligent matching. Provable impact.
              </h3>
            </div>
          </div>
          <a
            href="#how"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-teal-glow/30 px-5 py-3 text-sm font-medium text-teal-glow transition hover:bg-teal-glow/10"
          >
            See how it works
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </motion.div>
    </Section>
  );
}

/**
 * Trust cascade — the three proof cards, rehomed beside the "broken" thesis as a
 * staggered staircase. Unique motion: 3D tilt-in entrance, gentle idle float at
 * staggered phases, hover lift with a sheen sweep, plus a glowing connector that
 * echoes the matching-engine motif.
 */
function TrustCascade() {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      className="relative"
    >
      <span className="mb-5 inline-flex items-center gap-2.5">
        <Spark className="h-3 w-3 text-teal-glow" />
        <span className="text-[11px] font-medium uppercase tracking-label text-teal-glow/85">
          The Trendora standard
        </span>
      </span>

      <div className="relative flex flex-col gap-4">
        {/* glowing connector */}
        <span className="pointer-events-none absolute bottom-7 left-[1.65rem] top-7 hidden w-px bg-gradient-to-b from-teal-glow/0 via-teal-glow/30 to-teal-glow/0 lg:block" />

        {trust.map((t, i) => (
          <motion.div
            key={t.label}
            variants={{
              hidden: { opacity: 0, x: 40, rotateY: 12 },
              show: { opacity: 1, x: 0, rotateY: 0 },
            }}
            transition={{ duration: 0.7, delay: i * 0.12, ease: EASE }}
            style={{ transformPerspective: 800 }}
            className={cn("group/card relative", t.indent)}
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-50/70 p-5 shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)] transition-colors duration-300 hover:border-teal-glow/40"
            >
              {/* top light-catch */}
              <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              {/* hover sheen sweep */}
              <span className="pointer-events-none absolute -inset-y-2 -left-1/3 w-1/3 -skew-x-12 bg-white/5 opacity-0 blur-md transition-all duration-700 group-hover/card:left-[130%] group-hover/card:opacity-100" />

              <div className="relative flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-glow/10 text-teal-glow ring-1 ring-teal-glow/25">
                  <t.icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[11px] uppercase tracking-wide text-mist/55">
                      {t.label}
                    </p>
                    <p className="font-display text-2xl font-semibold tabular-nums text-cloud">
                      {t.value}
                    </p>
                  </div>
                  {t.bar ? (
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                      <motion.span
                        className="block h-full rounded-full bg-gradient-to-r from-teal to-teal-glow"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${t.bar}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 + i * 0.12, ease: EASE }}
                      />
                    </div>
                  ) : (
                    <p className="mt-1 text-xs text-mist/55">{t.sub}</p>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
