"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { OwlMark } from "@/components/ui/Logo";
import { Spark } from "@/components/ui/Card";
import { EASE } from "@/lib/utils";

export function FinalCTA() {
  return (
    <section className="relative px-4 pb-28 pt-8">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="relative overflow-hidden rounded-[2rem] border border-teal-glow/20 bg-gradient-to-b from-ink-50 to-ink-900 px-6 py-20 text-center sm:px-12 sm:py-24"
        >
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/3 rounded-full bg-teal-glow/15 blur-[100px]" />
          <div className="pointer-events-none absolute inset-0 bg-grid [background-size:44px_44px] [mask-image:radial-gradient(50%_50%_at_50%_50%,black,transparent)] opacity-40" />

          <div className="relative">
            <OwlMark className="mx-auto h-12 text-teal-glow drop-shadow-[0_0_16px_rgba(54,227,217,0.6)]" />
            <p className="eyebrow mt-6 justify-center">
              <Spark className="h-3 w-3 animate-twinkle" />
              Ready when you are
            </p>
            <h2 className="mx-auto mt-5 max-w-3xl font-display text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.04] text-cloud">
              Turn your next campaign into{" "}
              <span className="text-gradient">measurable influence.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-mist/60">
              Join 500+ brands and 12,000+ creators building the future of the
              creator economy on Trendora Clout.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Button href="/onboarding" size="lg" arrow>
                Start a campaign
              </Button>
              <Button href="/onboarding" size="lg" variant="outline">
                Apply as a creator
              </Button>
            </div>
            <p className="mt-6 text-xs text-mist/40">
              No credit card · Onboard in under 5 minutes
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
