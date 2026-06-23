"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BadgeCheck, Heart, Eye, TrendingUp, MapPin } from "lucide-react";
import type { Influencer } from "@/types";
import { SpotlightCard } from "@/components/motion/SpotlightCard";
import { formatCompact, BLUR } from "@/lib/utils";

const platformColor: Record<string, string> = {
  Instagram: "from-fuchsia-500/80 to-amber-400/80",
  YouTube: "from-red-500/80 to-rose-500/80",
  TikTok: "from-teal-glow/80 to-cyan-400/80",
  X: "from-slate-300/80 to-slate-500/80",
  LinkedIn: "from-sky-500/80 to-blue-600/80",
};

export function CreatorCard({
  creator,
  onOpen,
}: {
  creator: Influencer;
  onOpen?: (c: Influencer) => void;
}) {
  return (
    <SpotlightCard className="h-full transition-transform duration-300 hover:-translate-y-1">
      <button
        onClick={() => onOpen?.(creator)}
        data-cursor="hover"
        className="block w-full text-left"
      >
        {/* Cover */}
        <div className="relative h-40 overflow-hidden rounded-t-2xl">
          <Image
            src={creator.cover}
            alt=""
            fill
            sizes="(max-width:768px) 100vw, 33vw"
            placeholder="blur"
            blurDataURL={BLUR}
            className="object-cover opacity-70 transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-50 via-ink-50/40 to-transparent" />
          <span
            className={`absolute right-3 top-3 rounded-full bg-gradient-to-r px-2.5 py-1 text-[10px] font-semibold text-ink ${platformColor[creator.platform]}`}
          >
            {creator.platform}
          </span>
          {/* Avatar */}
          <Image
            src={creator.avatar}
            alt={creator.name}
            width={64}
            height={64}
            className="absolute -bottom-7 left-5 h-16 w-16 rounded-2xl object-cover ring-2 ring-ink shadow-glow"
          />
        </div>

        <div className="px-5 pb-5 pt-9">
          <div className="flex items-center gap-1.5">
            <h3 className="text-base font-semibold text-cloud">{creator.name}</h3>
            {creator.verified && <BadgeCheck className="h-4 w-4 text-teal-glow" />}
          </div>
          <p className="text-xs text-mist/50">
            {creator.handle} ·{" "}
            <span className="inline-flex items-center gap-0.5">
              <MapPin className="h-3 w-3" />
              {creator.location}
            </span>
          </p>

          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="rounded-md bg-teal-glow/10 px-2 py-0.5 text-[10px] font-medium text-teal-glow">
              {creator.niche}
            </span>
            {creator.tags.slice(0, 2).map((t) => (
              <span
                key={t}
                className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[10px] text-mist/50"
              >
                {t}
              </span>
            ))}
          </div>

          {/* Stats reveal */}
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-4">
            <Stat icon={Heart} label="Followers" value={formatCompact(creator.followers)} />
            <Stat icon={TrendingUp} label="Engage" value={`${creator.engagement}%`} />
            <Stat icon={Eye} label="Avg Views" value={formatCompact(creator.avgViews)} />
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-mist/50">
              From{" "}
              <span className="font-semibold text-cloud">
                ₹{formatCompact(creator.priceFrom)}
              </span>
              /post
            </span>
            <motion.span
              className="text-xs font-medium text-teal-glow"
              whileHover={{ x: 3 }}
            >
              View profile →
            </motion.span>
          </div>
        </div>
      </button>
    </SpotlightCard>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="text-center">
      <Icon className="mx-auto h-3.5 w-3.5 text-teal-glow/70" />
      <p className="mt-1 text-sm font-semibold text-cloud">{value}</p>
      <p className="text-[9px] uppercase tracking-wide text-mist/55">{label}</p>
    </div>
  );
}
