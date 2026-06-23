"use client";

import Image from "next/image";
import {
  BadgeCheck,
  MapPin,
  Heart,
  Eye,
  TrendingUp,
  Star,
  Sparkles,
} from "lucide-react";
import type { Influencer } from "@/types";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { formatCompact, BLUR } from "@/lib/utils";

const bars = [
  { label: "Audience authenticity", value: 94 },
  { label: "Brand safety", value: 88 },
  { label: "Content consistency", value: 91 },
];

export function CreatorProfileModal({
  creator,
  open,
  onClose,
}: {
  creator: Influencer | null;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose}>
      {creator && (
        <div>
          {/* Cover */}
          <div className="relative h-40 w-full overflow-hidden sm:h-48">
            <Image
              src={creator.cover}
              alt=""
              fill
              sizes="(max-width:640px) 100vw, 672px"
              placeholder="blur"
              blurDataURL={BLUR}
              className="object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
          </div>

          <div className="px-6 pb-7 sm:px-8">
            <div className="-mt-12 flex items-end gap-4">
              <Image
                src={creator.avatar}
                alt={creator.name}
                width={88}
                height={88}
                className="h-20 w-20 rounded-2xl object-cover ring-2 ring-ink shadow-glow"
              />
              <div className="pb-1">
                <div className="flex items-center gap-1.5">
                  <h2 className="font-display text-2xl font-semibold text-cloud">
                    {creator.name}
                  </h2>
                  {creator.verified && (
                    <BadgeCheck className="h-5 w-5 text-teal-glow" />
                  )}
                </div>
                <p className="flex items-center gap-2 text-sm text-mist/55">
                  {creator.handle}
                  <span className="inline-flex items-center gap-0.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {creator.location}
                  </span>
                </p>
              </div>
            </div>

            {/* Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-teal-glow/10 px-3 py-1 text-xs font-medium text-teal-glow">
                {creator.platform} · {creator.niche}
              </span>
              {creator.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-white/[0.05] px-3 py-1 text-xs text-mist/60"
                >
                  {t}
                </span>
              ))}
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-3 py-1 text-xs font-medium text-amber-300">
                <Star className="h-3 w-3 fill-amber-300" />
                {creator.rating}
              </span>
            </div>

            {/* Key stats */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              <KStat icon={Heart} label="Followers" value={formatCompact(creator.followers)} />
              <KStat icon={TrendingUp} label="Engagement" value={`${creator.engagement}%`} />
              <KStat icon={Eye} label="Avg views" value={formatCompact(creator.avgViews)} />
            </div>

            {/* Quality bars */}
            <div className="mt-6 space-y-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">
              <p className="flex items-center gap-2 text-sm font-medium text-cloud">
                <Sparkles className="h-4 w-4 text-teal-glow" />
                Trendora Trust Score
              </p>
              {bars.map((b) => (
                <div key={b.label}>
                  <div className="mb-1 flex justify-between text-xs text-mist/55">
                    <span>{b.label}</span>
                    <span className="text-teal-glow">{b.value}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal to-teal-glow"
                      style={{ width: `${b.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Footer actions */}
            <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-mist/55">
                Collaborations from{" "}
                <span className="font-semibold text-cloud">
                  ₹{formatCompact(creator.priceFrom)}
                </span>
                /post
              </p>
              <div className="flex gap-3">
                <Button variant="outline" size="md" magnetic={false}>
                  Save
                </Button>
                <Button href="/onboarding" size="md" magnetic={false} arrow>
                  Request collab
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
}

function KStat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 text-center">
      <Icon className="mx-auto h-4 w-4 text-teal-glow" />
      <p className="mt-2 font-display text-xl font-semibold text-cloud">{value}</p>
      <p className="text-[10px] uppercase tracking-wide text-mist/40">{label}</p>
    </div>
  );
}
