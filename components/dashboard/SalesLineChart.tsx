"use client";

import { LastDays } from "@/lib/types/modelTypes";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type Props = {
  data: LastDays[];
}

export function SalesLineChart({ data }: Props) {
  return (
    <div className="h-[500px] w-full rounded-xl border p-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          
          <XAxis
            dataKey="day"
            tickFormatter={(day) => `Día ${day}`}
          />

          <YAxis
            tickFormatter={(value) => `$${value}`}
          />

          <Tooltip
            labelFormatter={(label) => `Día ${label}`}
          />

          <Line
            type="monotone"
            dataKey="total"
            strokeWidth={2}
            dot
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
