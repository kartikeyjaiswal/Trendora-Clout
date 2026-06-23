"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X, Check, RotateCcw } from "lucide-react";
import type { Influencer } from "@/types";
import { influencers, niches, platforms } from "@/data/influencers";
import { CreatorCard } from "@/components/CreatorCard";
import { CreatorProfileModal } from "@/components/CreatorProfileModal";
import { Stagger } from "@/components/motion/Reveal";
import { cn, EASE } from "@/lib/utils";

const followerBands = [
  { label: "Any size", min: 0, max: Infinity },
  { label: "Micro · <250K", min: 0, max: 250_000 },
  { label: "Mid · 250K–1M", min: 250_000, max: 1_000_000 },
  { label: "Macro · 1M+", min: 1_000_000, max: Infinity },
];

const engagementBands = [
  { label: "Any rate", min: 0 },
  { label: "5%+", min: 5 },
  { label: "8%+", min: 8 },
  { label: "10%+", min: 10 },
];

const sorts = [
  { id: "followers", label: "Most followers" },
  { id: "engagement", label: "Top engagement" },
  { id: "price", label: "Lowest price" },
  { id: "rating", label: "Highest rated" },
] as const;

type SortId = (typeof sorts)[number]["id"];

const locations = ["All", ...Array.from(new Set(influencers.map((c) => c.location)))];

const DEFAULTS = {
  platform: "All",
  niche: "All",
  band: 0,
  eng: 0,
  location: "All",
  verified: false,
  sort: "followers" as SortId,
};

export function DiscoveryClient() {
  const [query, setQuery] = useState("");
  const [platform, setPlatform] = useState(DEFAULTS.platform);
  const [niche, setNiche] = useState(DEFAULTS.niche);
  const [band, setBand] = useState(DEFAULTS.band);
  const [eng, setEng] = useState(DEFAULTS.eng);
  const [location, setLocation] = useState(DEFAULTS.location);
  const [verified, setVerified] = useState(DEFAULTS.verified);
  const [sort, setSort] = useState<SortId>(DEFAULTS.sort);

  const [drawer, setDrawer] = useState(false);
  const [selected, setSelected] = useState<Influencer | null>(null);
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(() => {
    const b = followerBands[band];
    const minEng = engagementBands[eng].min;
    const q = query.trim().toLowerCase();
    const list = influencers.filter((c) => {
      const matchQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.niche.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q));
      const matchP = platform === "All" || c.platform === platform;
      const matchN = niche === "All" || c.niche === niche;
      const matchB = c.followers >= b.min && c.followers < b.max;
      const matchE = c.engagement >= minEng;
      const matchL = location === "All" || c.location === location;
      const matchV = !verified || c.verified;
      return matchQ && matchP && matchN && matchB && matchE && matchL && matchV;
    });
    return list.sort((a, c) => {
      switch (sort) {
        case "engagement":
          return c.engagement - a.engagement;
        case "price":
          return a.priceFrom - c.priceFrom;
        case "rating":
          return c.rating - a.rating;
        default:
          return c.followers - a.followers;
      }
    });
  }, [query, platform, niche, band, eng, location, verified, sort]);

  // Brief skeleton on any filter/search change — gives the "live platform" feel.
  const filterKey = `${query}|${platform}|${niche}|${band}|${eng}|${location}|${verified}|${sort}`;
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 360);
    return () => clearTimeout(t);
  }, [filterKey]);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const activeFilters = [
    platform !== "All" && { k: "platform", label: platform, clear: () => setPlatform("All") },
    niche !== "All" && { k: "niche", label: niche, clear: () => setNiche("All") },
    band !== 0 && { k: "band", label: followerBands[band].label, clear: () => setBand(0) },
    eng !== 0 && { k: "eng", label: engagementBands[eng].label, clear: () => setEng(0) },
    location !== "All" && { k: "location", label: location, clear: () => setLocation("All") },
    verified && { k: "verified", label: "Verified only", clear: () => setVerified(false) },
  ].filter(Boolean) as { k: string; label: string; clear: () => void }[];

  const activeCount = activeFilters.length;

  function resetAll() {
    setPlatform(DEFAULTS.platform);
    setNiche(DEFAULTS.niche);
    setBand(DEFAULTS.band);
    setEng(DEFAULTS.eng);
    setLocation(DEFAULTS.location);
    setVerified(DEFAULTS.verified);
    setSort(DEFAULTS.sort);
    setQuery("");
  }

  return (
    <>
      {/* Search-first row */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="group relative flex-1">
          <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-mist/40 transition group-focus-within:text-teal-glow" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search creators, brands, niches…"
            aria-label="Search creators"
            className="h-14 w-full rounded-2xl border border-white/10 bg-white/[0.03] pr-4 text-base text-cloud placeholder:text-mist/35 transition-all duration-200 focus:border-teal-glow/50 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-teal-glow/20"
            style={{ paddingLeft: "3.25rem" }}
          />
        </div>
        <button
          onClick={() => setDrawer(true)}
          className="relative inline-flex h-14 items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-6 text-sm font-medium text-mist/80 transition hover:border-teal-glow/40 hover:text-cloud"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {activeCount > 0 && (
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-teal-glow px-1.5 text-[11px] font-semibold text-ink">
              {activeCount}
            </span>
          )}
        </button>
      </div>

      {/* Active filter chips */}
      <AnimatePresence initial={false}>
        {activeFilters.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex flex-wrap items-center gap-2 pt-4">
              {activeFilters.map((f) => (
                <button
                  key={f.k}
                  onClick={f.clear}
                  className="inline-flex items-center gap-1.5 rounded-full border border-teal-glow/30 bg-teal-glow/10 py-1.5 pl-3 pr-2 text-xs text-teal-glow transition hover:bg-teal-glow/15"
                >
                  {f.label}
                  <X className="h-3 w-3" />
                </button>
              ))}
              <button
                onClick={resetAll}
                className="text-xs text-mist/50 underline-offset-2 transition hover:text-cloud hover:underline"
              >
                Clear all
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results header */}
      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-mist/55">
          {loading ? (
            <span className="inline-block h-4 w-28 animate-pulse rounded bg-white/[0.06] align-middle" />
          ) : (
            <>
              <span className="font-semibold text-cloud">{filtered.length}</span>{" "}
              {filtered.length === 1 ? "creator" : "creators"}
            </>
          )}
        </p>
        <div className="flex items-center gap-2">
          <span className="hidden text-xs text-mist/45 sm:inline">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortId)}
            aria-label="Sort results"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-cloud focus:border-teal-glow/50 focus:outline-none"
          >
            {sorts.map((s) => (
              <option key={s.id} value={s.id} className="bg-ink">
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <Stagger key={filterKey} className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <Stagger.Item key={c.id}>
              <CreatorCard creator={c} onOpen={setSelected} />
            </Stagger.Item>
          ))}
        </Stagger>
      ) : (
        <EmptyState onReset={resetAll} />
      )}

      <FilterDrawer
        open={drawer}
        onClose={() => setDrawer(false)}
        count={filtered.length}
        platform={platform}
        setPlatform={setPlatform}
        niche={niche}
        setNiche={setNiche}
        band={band}
        setBand={setBand}
        eng={eng}
        setEng={setEng}
        location={location}
        setLocation={setLocation}
        verified={verified}
        setVerified={setVerified}
        onReset={resetAll}
      />

      <CreatorProfileModal
        creator={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
      />
    </>
  );
}

/* ---------- Filter drawer ---------- */

function FilterDrawer(props: {
  open: boolean;
  onClose: () => void;
  count: number;
  platform: string;
  setPlatform: (v: string) => void;
  niche: string;
  setNiche: (v: string) => void;
  band: number;
  setBand: (v: number) => void;
  eng: number;
  setEng: (v: number) => void;
  location: string;
  setLocation: (v: string) => void;
  verified: boolean;
  setVerified: (v: boolean) => void;
  onReset: () => void;
}) {
  const { open, onClose, count } = props;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100]">
          <motion.div
            className="absolute inset-0 bg-ink-900/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-label="Filters"
            className="glass absolute inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-white/10"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] p-5">
              <h3 className="font-display text-lg font-semibold text-cloud">Filters</h3>
              <button
                onClick={onClose}
                aria-label="Close filters"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-mist/70 transition hover:text-cloud"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="no-scrollbar flex-1 space-y-7 overflow-y-auto p-5">
              <ChipGroup label="Platform">
                <Chip active={props.platform === "All"} onClick={() => props.setPlatform("All")}>
                  All
                </Chip>
                {platforms.map((p) => (
                  <Chip key={p} active={props.platform === p} onClick={() => props.setPlatform(p)}>
                    {p}
                  </Chip>
                ))}
              </ChipGroup>

              <ChipGroup label="Category / Niche">
                <Chip active={props.niche === "All"} onClick={() => props.setNiche("All")}>
                  All
                </Chip>
                {niches.map((n) => (
                  <Chip key={n} active={props.niche === n} onClick={() => props.setNiche(n)}>
                    {n}
                  </Chip>
                ))}
              </ChipGroup>

              <ChipGroup label="Audience size">
                {followerBands.map((b, i) => (
                  <Chip key={b.label} active={props.band === i} onClick={() => props.setBand(i)}>
                    {b.label}
                  </Chip>
                ))}
              </ChipGroup>

              <ChipGroup label="Engagement rate">
                {engagementBands.map((b, i) => (
                  <Chip key={b.label} active={props.eng === i} onClick={() => props.setEng(i)}>
                    {b.label}
                  </Chip>
                ))}
              </ChipGroup>

              <div>
                <p className="mb-2.5 text-[11px] uppercase tracking-wider text-mist/45">
                  Location
                </p>
                <select
                  value={props.location}
                  onChange={(e) => props.setLocation(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-cloud focus:border-teal-glow/50 focus:outline-none"
                >
                  {locations.map((l) => (
                    <option key={l} value={l} className="bg-ink">
                      {l === "All" ? "All locations" : l}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => props.setVerified(!props.verified)}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] p-4 text-left transition hover:border-white/20"
              >
                <div>
                  <p className="text-sm font-medium text-cloud">Verified creators only</p>
                  <p className="text-xs text-mist/50">Authenticity-checked profiles</p>
                </div>
                <span
                  className={cn(
                    "relative h-6 w-11 rounded-full transition-colors",
                    props.verified ? "bg-teal-glow" : "bg-white/15",
                  )}
                >
                  <span
                    className={cn(
                      "absolute top-0.5 h-5 w-5 rounded-full bg-ink transition-transform",
                      props.verified ? "translate-x-[1.4rem]" : "translate-x-0.5",
                    )}
                  />
                </span>
              </button>
            </div>

            <div className="flex items-center gap-3 border-t border-white/[0.06] p-5">
              <button
                onClick={props.onReset}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-3 text-sm text-mist/70 transition hover:text-cloud"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
              <button
                onClick={onClose}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-teal-glow px-5 py-3 text-sm font-semibold text-ink transition hover:-translate-y-0.5"
              >
                <Check className="h-4 w-4" />
                Show {count} {count === 1 ? "creator" : "creators"}
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ---------- bits ---------- */

function ChipGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-2.5 text-[11px] uppercase tracking-wider text-mist/45">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-2 text-xs transition-all",
        active
          ? "border-teal-glow/50 bg-teal-glow/10 text-teal-glow"
          : "border-white/10 text-mist/60 hover:border-white/25 hover:text-cloud",
      )}
    >
      {children}
    </button>
  );
}

function SkeletonCard() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.06] bg-ink-50/40">
      <div className="h-40 animate-pulse bg-white/[0.04]" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-1/2 animate-pulse rounded bg-white/[0.06]" />
        <div className="h-3 w-2/3 animate-pulse rounded bg-white/[0.04]" />
        <div className="flex gap-2 pt-2">
          <div className="h-8 flex-1 animate-pulse rounded bg-white/[0.04]" />
          <div className="h-8 flex-1 animate-pulse rounded bg-white/[0.04]" />
          <div className="h-8 flex-1 animate-pulse rounded bg-white/[0.04]" />
        </div>
      </div>
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="mt-8 rounded-3xl border border-dashed border-white/10 py-20 text-center"
    >
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-white/[0.02] text-mist/40">
        <Search className="h-6 w-6" />
      </div>
      <p className="mt-5 text-cloud">No creators match your filters</p>
      <p className="mx-auto mt-1 max-w-xs text-sm text-mist/50">
        Try widening the audience size or clearing a filter to see more of the network.
      </p>
      <button
        onClick={onReset}
        className="mt-5 text-sm font-medium text-teal-glow transition hover:text-cloud"
      >
        Reset filters
      </button>
    </motion.div>
  );
}
