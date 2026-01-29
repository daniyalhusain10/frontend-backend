"use client"
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip
} from "recharts";

const data = [
  { name: "Monday", total: 90 },
  { name: "Tuesday", total: 60 },
  { name: "Wednesday", total: 50 },
  { name: "Thursday", total: 40 },
  { name: "Friday", total: 30 },
  { name: "Saturday", total: 20 },
  { name: "Sunday", total: 80 },
];

export default function DashboardChart() {
  return (
    <div className="bg-white p-6  w-full   ">
      <div className="flex flex-col mb-6">
        <h3 className="font-bold text-lg text-gray-900">
          Revenue Overview
        </h3>
        <p className="text-sm text-gray-500">
          Weekly performance (auto scaled)
        </p>
      </div>

      <div className="h-[300px] w-full">
       <ResponsiveContainer width="100%" height="100%">
  {/* Margin left ko 0 ya 5 rakhein taake pehli candle na kate */}
  <BarChart data={data} margin={{ top: 10, left: 0, right: 10, bottom: 0 }}>
    
    <CartesianGrid
      strokeDasharray="3 3"
      vertical={false}
      stroke="#f0f0f0"
    />

    <XAxis
      dataKey="name"
      fontSize={12}
      tickLine={false}
      axisLine={false}
      interval={0}
      tickFormatter={(value) => value.slice(0, 3)}
      tick={{ fill: '#64748b' }}
      dy={10} // Labels ko thoda niche karne ke liye
    />

    {/* hide hatane ki zaroorat nahi, bas width 0 kar dein agar problem ho */}
    <YAxis
      hide
      domain={[0, "dataMax + 10"]}
    />

    <Tooltip
      cursor={{ fill: "#f8fafc" }}
      contentStyle={{
        borderRadius: "8px",
        border: "none",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
      }}
    />

    <Bar
      dataKey="total"
      fill="#FF691B"
      radius={[6, 6, 0, 0]}
      barSize={35} // Thoda size adjust kiya taake gaps sahi lagein
    />
  </BarChart>
</ResponsiveContainer>
      </div>
    </div>
  );
}