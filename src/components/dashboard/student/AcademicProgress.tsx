"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function AcademicProgress() {
  const chartData = [
    { subject: "THEOLOGY", score: 90, fill: "var(--color-theology)" },
    { subject: "HISTORY", score: 85, fill: "var(--color-history)" },
    { subject: "GE'EZ", score: 95, fill: "var(--color-geez)" },
  ];

  const chartConfig = {
    theology: { label: "Theology", color: "#D9A441" },
    history: { label: "History", color: "#E0B35D" },
    geez: { label: "Ge'ez", color: "#E7C27A" },
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-sm">
      <h2 className="text-sm font-semibold text-foreground mb-4">Academic Progress</h2>
      
      <div className="h-[200px] w-full">
        <ChartContainer config={chartConfig} className="h-full w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 30, left: -20, bottom: 0 }}
              barSize={12}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border)" />
              <XAxis type="number" hide domain={[0, 100]} />
              <YAxis 
                type="category" 
                dataKey="subject" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: "var(--foreground)", fontWeight: 600 }}
              />
              <ChartTooltip 
                cursor={{ fill: "transparent" }} 
                content={<ChartTooltipContent hideIndicator />} 
              />
              <Bar 
                dataKey="score" 
                radius={[0, 4, 4, 0] as [number, number, number, number]} 
                background={{ fill: 'var(--muted)' }}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-6">
        <div className="flex flex-col gap-1">
          <p className="text-[10px] font-bold text-foreground">Semester GPA</p>
          <h3 className="font-bricolage text-3xl font-bold text-foreground">3.85</h3>
        </div>
        
        <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-brand-gold text-[10px] font-bold text-foreground">
          Top 4%
        </div>
      </div>
    </div>
  );
}
