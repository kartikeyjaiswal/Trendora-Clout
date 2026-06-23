"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Reveal, Stagger } from "@/components/motion/Reveal";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { Spark } from "@/components/ui/Card";
import { testimonials } from "@/data/testimonials";
import { BLUR } from "@/lib/utils";

export function Testimonials() {
  const [featured, ...rest] = testimonials;

  return (
    <Section id="testimonials">
      <SectionHeader
        eyebrow="Loved by both sides"
        title="Brands and creators, finally aligned"
        lead="The proof is in the partnerships — and the performance they unlock."
        action={
          <dl className="flex gap-8">
            {[
              { v: "4.3×", l: "avg ROAS" },
              { v: "500+", l: "brands" },
              { v: "98%", l: "would refer" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-2xl font-semibold tabular-nums text-cloud">
                  {s.v}
                </dt>
                <dd className="text-[11px] uppercase tracking-wide text-mist/50">
                  {s.l}
                </dd>
              </div>
            ))}
          </dl>
        }
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-12">
        {/* Featured quote — the one bold editorial moment */}
        <Reveal direction="right" className="lg:col-span-7">
          <SpotlightCard className="flex h-full flex-col justify-between p-8 sm:p-10">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-label text-teal-glow/85">
                <Spark className="h-3 w-3" /> Featured story
              </span>
              <blockquote className="mt-6 text-balance font-display text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium leading-[1.3] text-cloud">
                <span className="text-teal-glow/70">“</span>
                {featured.quote.replace(/^"|"$/g, "")}
                <span className="text-teal-glow/70">”</span>
              </blockquote>
            </div>
            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Image
                  src={featured.avatar}
                  alt={featured.name}
                  width={48}
                  height={48}
                  placeholder="blur"
                  blurDataURL={BLUR}
                  className="h-12 w-12 rounded-full object-cover ring-1 ring-teal-glow/30"
                />
                <div>
                  <p className="text-sm font-semibold text-cloud">{featured.name}</p>
                  <p className="text-xs text-mist/55">
                    {featured.role} · {featured.company}
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-teal-glow/25 bg-teal-glow/[0.06] px-3 py-1.5 font-display text-sm font-semibold tabular-nums text-teal-glow">
                4.2× ROAS
              </span>
            </div>
          </SpotlightCard>
        </Reveal>

        {/* Supporting quotes stacked */}
        <Stagger className="flex flex-col gap-5 lg:col-span-5">
          {rest.map((t) => (
            <Stagger.Item key={t.id} className="h-full">
              <SpotlightCard className="h-full p-6">
                <Quote className="h-5 w-5 text-teal-glow/40" />
                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-mist/80">
                  {t.quote.replace(/^"|"$/g, "")}
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={38}
                    height={38}
                    placeholder="blur"
                    blurDataURL={BLUR}
                    className="h-9 w-9 rounded-full object-cover ring-1 ring-white/10"
                  />
                  <p className="text-xs text-mist/65">
                    <span className="font-semibold text-cloud">{t.name}</span> ·{" "}
                    {t.company}
                  </p>
                </div>
              </SpotlightCard>
            </Stagger.Item>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
