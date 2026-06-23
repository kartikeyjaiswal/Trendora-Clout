"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  LayoutDashboard,
  Megaphone,
  Users,
  MessagesSquare,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
  Search,
  Plus,
  TrendingUp,
  Target,
  Activity,
  MousePointerClick,
} from "lucide-react";
import { Counter } from "@/components/motion/Counter";
import { OwlMark } from "@/components/ui/Logo";
import {
  reachSeries,
  roiSeries,
  audienceSplit,
  campaignTimeline,
  activityFeed,
  notifications,
  kpis,
} from "@/data/dashboard";
import { cn, EASE } from "@/lib/utils";

const nav = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: Megaphone, label: "Campaigns" },
  { icon: Users, label: "Creators" },
  { icon: MessagesSquare, label: "Messages" },
  { icon: BarChart3, label: "Analytics" },
];

const kpiIcons = [TrendingUp, Target, Users, MousePointerClick];
const pieColors = ["#36E3D9", "#008783", "#0b6f6c", "#0a4543"];

export function DashboardClient() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  return (
    <div className="glass overflow-hidden rounded-3xl border-white/10 shadow-card">
      <div className="grid lg:grid-cols-[230px_1fr]">
        {/* Sidebar */}
        <aside className="hidden flex-col border-r border-white/[0.06] bg-ink-900/40 p-5 lg:flex">
          <div className="flex items-center gap-2 px-2">
            <OwlMark className="h-7 text-teal-glow" />
            <span className="font-display text-sm font-semibold tracking-widest text-cloud">
              TRENDORA
            </span>
          </div>

          <nav className="mt-8 space-y-1">
            {nav.map((n) => {
              const active = activeNav === n.label;
              return (
                <button
                  key={n.label}
                  onClick={() => setActiveNav(n.label)}
                  className={cn(
                    "relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                    active ? "text-cloud" : "text-mist/55 hover:text-cloud",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="dash-active"
                      className="absolute inset-0 -z-10 rounded-xl bg-teal-glow/10 ring-1 ring-inset ring-teal-glow/25"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <n.icon className="h-4 w-4" />
                  {n.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-auto rounded-2xl border border-teal-glow/20 bg-teal-sheen p-4">
            <p className="text-xs font-medium text-cloud">Pro workspace</p>
            <p className="mt-1 text-[11px] text-mist/55">
              Unlimited campaigns & seats.
            </p>
            <button className="mt-3 w-full rounded-lg bg-teal-glow px-3 py-2 text-xs font-semibold text-ink">
              Upgrade
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="p-5 sm:p-7">
          {/* Topbar */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-mist/45">Welcome back, Priya</p>
              <h2 className="font-display text-xl font-semibold text-cloud sm:text-2xl">
                {activeNav} overview
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative hidden sm:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mist/40" />
                <input
                  placeholder="Search…"
                  className="w-44 rounded-xl border border-white/10 bg-white/[0.03] py-2 pl-9 pr-3 text-sm text-cloud placeholder:text-mist/35 focus:border-teal-glow/40 focus:outline-none"
                />
              </div>
              <button className="relative grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-mist/60">
                <Bell className="h-4 w-4" />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-teal-glow" />
              </button>
              <button className="hidden items-center gap-1.5 rounded-xl bg-teal-glow px-3 py-2.5 text-sm font-semibold text-ink sm:inline-flex">
                <Plus className="h-4 w-4" /> New
              </button>
            </div>
          </div>

          {/* KPI row */}
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {kpis.map((k, i) => {
              const Icon = kpiIcons[i];
              return (
                <motion.div
                  key={k.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}
                  className="rounded-2xl border border-white/[0.07] bg-ink-50/40 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-glow/10 text-teal-glow">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className={cn(
                        "inline-flex items-center gap-0.5 text-xs font-medium",
                        k.positive ? "text-teal-glow" : "text-rose-400",
                      )}
                    >
                      {k.positive ? (
                        <ArrowUpRight className="h-3 w-3" />
                      ) : (
                        <ArrowDownRight className="h-3 w-3" />
                      )}
                      {k.delta}%
                    </span>
                  </div>
                  <p className="mt-3 font-display text-2xl font-semibold text-cloud">
                    {k.label === "Campaign ROI" ? (
                      <Counter value={k.value} suffix="%" />
                    ) : (
                      k.display
                    )}
                  </p>
                  <p className="text-xs text-mist/45">{k.label}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Charts row */}
          <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
            {/* Campaign growth */}
            <Panel title="Campaign growth" subtitle="Reach vs engagement · 9 mo">
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={reachSeries} margin={{ left: -24, right: 6, top: 6 }}>
                    <defs>
                      <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#36E3D9" stopOpacity={0.45} />
                        <stop offset="100%" stopColor="#36E3D9" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#7c9cff" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#7c9cff" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="month" tick={{ fill: "#6b7480", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#6b7480", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={tooltipStyle}
                      labelStyle={{ color: "#E6EBEF" }}
                    />
                    <Area type="monotone" dataKey="reach" stroke="#36E3D9" strokeWidth={2.5} fill="url(#g1)" dot={false} />
                    <Area type="monotone" dataKey="engagement" stroke="#7c9cff" strokeWidth={2} fill="url(#g2)" dot={false} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Panel>

            {/* Audience pie */}
            <Panel title="Audience" subtitle="By age group">
              <div className="flex h-60 items-center">
                <ResponsiveContainer width="60%" height="100%">
                  <PieChart>
                    <Pie
                      data={audienceSplit}
                      dataKey="value"
                      innerRadius={42}
                      outerRadius={70}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {audienceSplit.map((_, i) => (
                        <Cell key={i} fill={pieColors[i]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                  </PieChart>
                </ResponsiveContainer>
                <ul className="flex-1 space-y-2">
                  {audienceSplit.map((a, i) => (
                    <li key={a.name} className="flex items-center gap-2 text-xs">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: pieColors[i] }} />
                      <span className="text-mist/60">{a.name}</span>
                      <span className="ml-auto font-medium text-cloud">{a.value}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Panel>
          </div>

          {/* ROI bar + timeline + feed */}
          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1fr]">
            <Panel title="ROI by category" subtitle="% return on spend">
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={roiSeries} margin={{ left: -24, right: 6, top: 6 }}>
                    <XAxis dataKey="name" tick={{ fill: "#6b7480", fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#6b7480", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(54,227,217,0.06)" }} />
                    <Bar dataKey="roi" radius={[6, 6, 0, 0]}>
                      {roiSeries.map((_, i) => (
                        <Cell key={i} fill={i % 2 ? "#008783" : "#36E3D9"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Panel>

            <Panel title="Notifications" subtitle="Latest events">
              <ul className="space-y-3">
                {notifications.map((n, i) => (
                  <li key={i} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                    <span className={cn("mt-1 h-2 w-2 rounded-full", n.tone === "teal" ? "bg-teal-glow" : "bg-mist/40")} />
                    <div>
                      <p className="text-sm font-medium text-cloud">{n.title}</p>
                      <p className="text-xs text-mist/50">{n.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>

          {/* Campaign timeline + activity */}
          <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <Panel title="Campaign timeline" subtitle="Active & upcoming">
              <ul className="space-y-4">
                {campaignTimeline.map((c) => (
                  <li key={c.name}>
                    <div className="mb-1.5 flex items-center justify-between text-sm">
                      <span className="flex items-center gap-2 text-cloud">
                        <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                        {c.name}
                      </span>
                      <span className="flex items-center gap-3 text-xs text-mist/45">
                        <span>{c.creators} creators</span>
                        <span
                          className={cn(
                            "rounded-full px-2 py-0.5",
                            c.status === "Live"
                              ? "bg-teal-glow/10 text-teal-glow"
                              : c.status === "Scheduled"
                                ? "bg-indigo-400/10 text-indigo-300"
                                : "bg-white/[0.05] text-mist/50",
                          )}
                        >
                          {c.status}
                        </span>
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: c.color }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${c.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: EASE }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </Panel>

            <Panel title="Activity" subtitle="Collaboration feed">
              <ul className="space-y-3.5">
                {activityFeed.map((a, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-glow/10 text-[10px] font-semibold text-teal-glow">
                      {a.who.slice(0, 2).toUpperCase()}
                    </span>
                    <p className="text-mist/65">
                      <span className="font-medium text-cloud">{a.who}</span> {a.action}{" "}
                      <span className="text-teal-glow">{a.target}</span>
                      <span className="ml-1 text-mist/35">· {a.time}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </Panel>
          </div>
        </div>
      </div>
    </div>
  );
}

const tooltipStyle = {
  background: "#0A0F14",
  border: "1px solid rgba(54,227,217,0.3)",
  borderRadius: 12,
  fontSize: 12,
} as const;

function Panel({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/[0.07] bg-ink-50/40 p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-cloud">{title}</p>
          {subtitle && <p className="text-xs text-mist/45">{subtitle}</p>}
        </div>
        <Activity className="h-4 w-4 text-mist/30" />
      </div>
      {children}
    </div>
  );
}
