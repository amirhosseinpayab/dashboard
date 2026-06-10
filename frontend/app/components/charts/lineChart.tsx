"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "شنبه", فروش: 400 },
  { name: "یکشنبه", فروش: 300 },
  { name: "دوشنبه", فروش: 500 },
  { name: "سه‌شنبه", فروش: 200 },
  { name: "چهارشنبه", فروش: 700 },
  { name: "پنجشنبه", فروش: 600 },
  { name: "جمعه", فروش: 800 },
];

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(value);

export default function SalesChart() {
  return (
    <div className="w-full bg-white p-4 rounded-xl border">
      
      <h2 className="text-lg font-bold mb-4">
        نمودار فروش هفتگی
      </h2>

      <div className="w-full h-75">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>


            <XAxis dataKey="name" />

            <YAxis tickFormatter={formatNumber} />


            <Tooltip formatter={(value) => formatNumber(value as number)} />

            <Line
              type="monotone"
              dataKey="فروش"
              stroke="#3b82f6"
              strokeWidth={2.5}
            />

          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}