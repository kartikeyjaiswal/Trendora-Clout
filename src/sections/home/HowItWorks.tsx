"use client";

import { motion } from "framer-motion";
import { FileText, Cpu, Rocket } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { EASE } from "@/lib/utils";

const steps = [
  {
    no: "01",
    icon: FileText,
    title: "Brand Brief",
    body: "Tell us your goal, audience and budget. Our intake distills it into a structured campaign brief in minutes.",
    points: ["Goal + KPI capture", "Audience targeting", "Smart budget bands"],
  },
  {
    no: "02",
    icon: Cpu,
    title: "Smart Matching",
    body: "The engine scores thousands of verified creators on audience fit, authenticity and historical performance.",
    points: ["Fraud-filtered reach", "Fit & affinity scoring", "Ranked shortlist"],
  },
  {
    no: "03",
    icon: Rocket,
    title: "Campaign Success",
    body: "Launch, collaborate and track every deliverable. Watch ROI compound on a live, investor-grade dashboard.",
    points: ["Live tracking", "Auto attribution", "Provable ROAS"],
  },
];

export function HowItWorks() {
  return (
    <Section id="how">
      <SectionHeader
        eyebrow="The journey"
        title="From brief to breakout in three moves"
        lead="A single workflow that replaces the DMs, the spreadsheets and the guesswork."
      />

      <div className="relative mt-16">
        {/* connecting line */}
        <motion.div
          aria-hidden
          className="absolute left-0 right-0 top-[3.25rem] hidden h-px origin-left bg-gradient-to-r from-transparent via-teal-glow/40 to-transparent md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE }}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.no}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.18, ease: EASE }}
              className="group relative"
            >
              {/* node */}
              <div className="relative z-10 mx-auto mb-6 grid h-[6.5rem] w-[6.5rem] place-items-center">
                <span className="absolute inset-0 rounded-full border border-white/10 transition-colors group-hover:border-teal-glow/40" />
                <span className="absolute inset-0 rounded-full bg-teal-glow/0 blur-xl transition-all duration-500 group-hover:bg-teal-glow/10" />
                <span className="glass grid h-16 w-16 place-items-center rounded-2xl text-teal-glow ring-1 ring-white/10 transition-transform duration-500 group-hover:-translate-y-1">
                  <s.icon className="h-7 w-7" />
                </span>
              </div>

              <div className="rounded-2xl border border-white/[0.07] bg-ink-50/40 p-7 text-center transition-all duration-500 group-hover:border-teal-glow/20">
                <span className="font-display text-sm tracking-[0.3em] text-teal-glow/60">
                  {s.no}
                </span>
                <h3 className="mt-2 text-xl font-semibold text-cloud">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist/55">{s.body}</p>
                <ul className="mt-5 space-y-2 text-left">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-xs text-mist/65">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-glow" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
