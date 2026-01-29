"use client"
import React from 'react';
import { TrendingUp } from "lucide-react";
import { YAxis } from "recharts";

import { 
  CartesianGrid, 
  LabelList, 
  Line, 
  LineChart, 
  XAxis, 
  ResponsiveContainer, 
  Tooltip 
} from "recharts";

const chartData = [
  { month: "January", users: 186 },
  { month: "February", users: 305 },
  { month: "March", users: 237 },
  { month: "April", users: 73 },
  { month: "May", users: 209 },
  { month: "June", users: 214 },
];

export default function SimpleLineChart() {
  return (
    // Main Card Wrapper
    <div className="w-full mx-auto  bg-white     overflow-hidden">
        <div className="p-6 pb-2">
        <h3 className="text-m font-bold text-slate-900 tracking-tight">Last 6 month's Data</h3>
        <p className="text-xs text-slate-500">January - June 2024</p>
      </div>

      {/* Chart Area */}
      <div className="p-6 pt-0 h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={chartData}
            margin={{ top: 25, left: 0, right: 10, bottom: 0 }}
          >
            <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" />
            
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={10}
              tick={{ fill: '#64748b', fontSize: 12 }}
              tickFormatter={(value) => value.slice(0, 3)}
            />

            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
              cursor={{ stroke: '#cbd5e1', strokeWidth: 1 }}
            />
          <YAxis 
            tickLine={false}
            axisLine={false}
                  // 👈 Ye fix width de dega taake "anda" (numbers) bahar na nikalay
        tickMargin={20}
            domain={[0, "dataMax + 50"]} // automatically scale to max users
          />
            <Line
              dataKey="users"
              type="natural"
              stroke="#FF691B" // standard blue color
              strokeWidth={2}
              dot={{ fill: "#FF691B", r: 4 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            >
              <LabelList
                dataKey="users"
                position="top"
                offset={12}
                fontSize={12}
                fill="#0f172a" // slate-900
              />
            </Line>
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Area */}
      <div className="p-3 pt-0 border-t border-slate-50 mt-2 flex flex-col gap-1">
        <div className="flex items-center text-sm gap-2 font-semibold text-slate-900">
          Trending up  <TrendingUp size={18} className="text-emerald-500" />
        </div>
       
      </div>
    </div>
  );
}