"use client";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function HRVChart({ data }: { data: { date: string; hrv: number; rhr: number }[] }) {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, bottom: 0, left: -10 }}>
          <defs>
            <linearGradient id="hrvFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7cf2c8" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#7cf2c8" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#1a1d23" vertical={false} />
          <XAxis
            dataKey="date"
            stroke="#5b6471"
            fontSize={11}
            tickFormatter={(d) => d.slice(5)}
          />
          <YAxis stroke="#5b6471" fontSize={11} />
          <Tooltip
            contentStyle={{ background: "#15181d", border: "1px solid #23272f", borderRadius: 8 }}
            labelStyle={{ color: "#9aa3af" }}
          />
          <Area
            type="monotone"
            dataKey="hrv"
            stroke="#7cf2c8"
            strokeWidth={2}
            fill="url(#hrvFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
