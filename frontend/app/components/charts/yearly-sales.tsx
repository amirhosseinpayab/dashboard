"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "فروردین", فروش: 4000 },
  { month: "اردیبهشت", فروش: 3000 },
  { month: "خرداد", فروش: 5000 },
  { month: "تیر", فروش: 4780 },
  { month: "مرداد", فروش: 5890 },
  { month: "شهریور", فروش: 4390 },
  { month: "مهر", فروش: 6490 },
  { month: "آبان", فروش: 7000 },
  { month: "آذر", فروش: 8100 },
  { month: "دی", فروش: 7500 },
  { month: "بهمن", فروش: 8600 },
  { month: "اسفند", فروش: 9800 },
];

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(value);


export default function YearlySalesChart() {
  return (
    <div className="w-full bg-white p-6 rounded-xl border">
      <div className="mb-4">
        <h2 className="text-xl font-bold">فروش سالیانه</h2>
        <p className="text-sm text-gray-500">عملکرد کلی فروش در سال جاری</p>
      </div>

      {/* BIG CHART */}
      <div className="h-100">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <XAxis dataKey="month" />
            <YAxis tickFormatter={formatNumber} />

            <Tooltip
              formatter={(value) =>
                new Intl.NumberFormat("fa-IR").format(value as number)
              }
            />

            <Area
              type="monotone"
              dataKey="فروش"
              stroke="#22c55e"
              fill="#22c55e"
              fillOpacity={0.2}
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
