"use client";
import { LineChart, Line, ResponsiveContainer, YAxis } from "recharts";

export function Sparkline({ data, color = "#7cf2c8", height = 40 }: { data: number[]; color?: string; height?: number }) {
  const series = data.map((v, i) => ({ i, v }));
  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={series} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
          <YAxis hide domain={["dataMin", "dataMax"]} />
          <Line type="monotone" dataKey="v" stroke={color} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
