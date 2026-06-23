"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { reachSeries } from "@/data/dashboard";

/** Recharts area chart, isolated so it can be lazy-loaded off the home bundle. */
export default function ReachChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={reachSeries} margin={{ left: -22, right: 6, top: 6 }}>
        <defs>
          <linearGradient id="reachFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#36E3D9" stopOpacity={0.5} />
            <stop offset="100%" stopColor="#36E3D9" stopOpacity={0} />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="month"
          tick={{ fill: "#6b7480", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fill: "#6b7480", fontSize: 11 }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            background: "#0A0F14",
            border: "1px solid rgba(54,227,217,0.3)",
            borderRadius: 12,
            fontSize: 12,
          }}
          labelStyle={{ color: "#E6EBEF" }}
          itemStyle={{ color: "#36E3D9" }}
        />
        <Area
          type="monotone"
          dataKey="reach"
          stroke="#36E3D9"
          strokeWidth={2.5}
          fill="url(#reachFill)"
          dot={false}
          activeDot={{ r: 5, fill: "#36E3D9" }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
