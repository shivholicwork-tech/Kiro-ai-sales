"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Mon", leads: 12, messages: 24 },
  { name: "Tue", leads: 19, messages: 32 },
  { name: "Wed", leads: 15, messages: 28 },
  { name: "Thu", leads: 22, messages: 41 },
  { name: "Fri", leads: 28, messages: 35 },
  { name: "Sat", leads: 18, messages: 22 },
  { name: "Sun", leads: 14, messages: 18 },
];

export function AnalyticsChart() {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl dark:bg-white/5">
      <h3 className="mb-4 text-lg font-semibold">Lead Analytics</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="currentColor" fontSize={12} />
            <YAxis stroke="currentColor" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(0,0,0,0.8)",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "12px",
                backdropFilter: "blur(12px)",
              }}
            />
            <Line
              type="monotone"
              dataKey="leads"
              stroke="hsl(221.2, 83.2%, 53.3%)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="messages"
              stroke="hsl(174, 80%, 50%)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
