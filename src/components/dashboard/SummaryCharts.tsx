"use client";

import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip, RadialBarChart, RadialBar, PolarAngleAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export function SummaryCharts() {
  // Chart 1: Learning Activity (Programs vs Courses)
  const learningData = [
    { name: "Programs", active: 2, completed: 1 },
    { name: "Courses", active: 4, completed: 3 },
  ];
  const learningConfig = {
    active: { label: "Active", color: "#D9A441" },
    completed: { label: "Completed", color: "#F0E4CD" },
  };

  // Chart 2: Tasks & Events (Assignments vs Live Classes)
  const taskData = [
    { name: "Assignments Due", value: 3, color: "#EF4444" },
    { name: "Live Classes", value: 1, color: "#3B82F6" },
  ];
  const taskConfig = {
    assignments: { label: "Assignments Due", color: "#EF4444" },
    classes: { label: "Live Classes", color: "#3B82F6" },
  };

  // Chart 3: Performance (Attendance & GOA)
  // We'll use a RadialBarChart for Attendance (92%) and GOA (96% relative to 4.0)
  const performanceData = [
    { name: "GOA", value: 96, fill: "#06B6D4" }, // 3.85 / 4.0 = 96%
    { name: "Attendance", value: 92, fill: "#10B981" },
  ];
  const performanceConfig = {
    goa: { label: "GOA (3.85)", color: "#06B6D4" },
    attendance: { label: "Attendance (92%)", color: "#10B981" },
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* Chart 1: Learning Activity */}
      <div className="flex flex-col justify-between p-2">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Learning Activity</h2>
          <p className="text-[10px] text-muted-foreground mt-1">Active vs Completed</p>
        </div>
        <div className="h-[120px] w-full mt-4">
          <ChartContainer config={learningConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={learningData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} />
                <YAxis hide />
                <ChartTooltip cursor={{ fill: "transparent" }} content={<ChartTooltipContent />} />
                <Bar dataKey="completed" fill="var(--color-completed)" radius={[4, 4, 0, 0]} stackId="a" />
                <Bar dataKey="active" fill="var(--color-active)" radius={[4, 4, 0, 0]} stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </div>

      {/* Chart 2: Upcoming Workload */}
      <div className="flex flex-col justify-between p-2">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Upcoming Workload</h2>
          <p className="text-[10px] text-muted-foreground mt-1">Assignments vs Classes</p>
        </div>
        <div className="h-[120px] w-full mt-4 relative">
          <ChartContainer config={taskConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={taskData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={55}
                  strokeWidth={2}
                  stroke="var(--background)"
                >
                  {taskData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
          <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
            <span className="font-bricolage text-2xl font-bold text-foreground leading-none">04</span>
            <span className="text-[9px] font-medium text-muted-foreground uppercase tracking-widest mt-1">Total</span>
          </div>
        </div>
      </div>

      {/* Chart 3: Performance Metrics */}
      <div className="flex flex-col justify-between p-2">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Performance Metrics</h2>
          <p className="text-[10px] text-muted-foreground mt-1">Attendance & GOA</p>
        </div>
        <div className="h-[120px] w-full mt-4">
          <ChartContainer config={performanceConfig} className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart 
                cx="50%" 
                cy="50%" 
                innerRadius="40%" 
                outerRadius="100%" 
                barSize={10} 
                data={performanceData}
                startAngle={90}
                endAngle={-270}
              >
                <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
                <RadialBar
                  background={{ fill: "var(--muted)" }}
                  dataKey="value"
                  cornerRadius={10}
                />
                <ChartTooltip content={<ChartTooltipContent hideLabel />} />
              </RadialBarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </div>

    </div>
  );
}
