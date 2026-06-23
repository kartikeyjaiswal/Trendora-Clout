"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Stagger } from "@/components/motion/Reveal";
import { CreatorCard } from "@/components/CreatorCard";
import { influencers } from "@/data/influencers";

export function CreatorShowcase() {
  const featured = influencers.slice(0, 6);

  return (
    <Section id="creators">
      <SectionHeader
        eyebrow="The network"
        title="A curated roster of verified creators"
        lead="Hand-checked for authenticity, scored for fit, ready to collaborate."
        action={
          <Link
            href="/discovery"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-sm text-mist/70 transition hover:border-teal-glow/40 hover:text-cloud"
          >
            Explore all 12K+
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        }
      />

      {/* Asymmetric column rhythm: the middle column rides lower so the grid
          stair-steps instead of locking into a rigid 3×2 block. */}
      <Stagger className="mt-14 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((c, i) => (
          <Stagger.Item
            key={c.id}
            className={i % 3 === 1 ? "lg:mt-14" : i % 3 === 2 ? "lg:mt-7" : ""}
          >
            <CreatorCard creator={c} />
          </Stagger.Item>
        ))}
      </Stagger>
    </Section>
  );
}
