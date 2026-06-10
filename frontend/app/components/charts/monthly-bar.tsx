"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "فروردین", فروش: 400 },
  { name: "اردیبهشت", فروش: 300 },
  { name: "خرداد", فروش: 500 },
  { name: "تیر", فروش: 200 },
  { name: "مرداد", فروش: 700 },
];

const formatNumber = (value: number) =>
  new Intl.NumberFormat("fa-IR").format(value);


export default function MonthlyBar() {
  return (
    <div className="w-full bg-white p-4 rounded-xl border">
      <h2 className="text-lg font-bold mb-4">فروش ماهانه</h2>

      <div className="h-75">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" />

            <YAxis tickFormatter={formatNumber} />

            <Tooltip formatter={(value) => formatNumber(value as number)} />

            <Bar dataKey="فروش" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
