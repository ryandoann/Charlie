"use client";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function LoadChart({
  data,
}: {
  data: { date: string; acute: number; chronic: number }[];
}) {
  return (
    <div className="h-56">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 12, bottom: 0, left: -10 }}>
          <CartesianGrid stroke="#1a1d23" vertical={false} />
          <XAxis dataKey="date" stroke="#5b6471" fontSize={11} tickFormatter={(d) => d.slice(5)} />
          <YAxis stroke="#5b6471" fontSize={11} />
          <Tooltip
            contentStyle={{ background: "#15181d", border: "1px solid #23272f", borderRadius: 8 }}
            labelStyle={{ color: "#9aa3af" }}
          />
          <Legend wrapperStyle={{ fontSize: 11, color: "#9aa3af" }} />
          <Line type="monotone" dataKey="acute" stroke="#f59e6a" strokeWidth={2} dot={false} name="Acute (7d)" />
          <Line type="monotone" dataKey="chronic" stroke="#7aa2f7" strokeWidth={2} dot={false} name="Chronic (28d)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
