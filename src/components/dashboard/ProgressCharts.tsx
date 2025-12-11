"use client";

import { useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";
import { LineChart, CartesianGrid, XAxis, YAxis, Line, Legend } from "recharts";
import type { SymptomLog } from "@/lib/types";
import { format } from 'date-fns';
import { LineChart as LineChartIcon } from "lucide-react";

type ProgressChartsProps = {
  symptomLogs: SymptomLog[];
};

const chartConfig = {
  severity: {
    label: "Symptom Severity",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export function ProgressCharts({ symptomLogs }: ProgressChartsProps) {
  const chartData = useMemo(() => {
    const dataByDate: { [key: string]: { totalSeverity: number; count: number } } = {};
    symptomLogs.forEach(log => {
      const dateKey = format(log.date, 'MMM d');
      if (!dataByDate[dateKey]) {
        dataByDate[dateKey] = { totalSeverity: 0, count: 0 };
      }
      dataByDate[dateKey].totalSeverity += log.severity;
      dataByDate[dateKey].count += 1;
    });

    return Object.entries(dataByDate)
      .map(([date, { totalSeverity, count }]) => ({
        date,
        severity: parseFloat((totalSeverity / count).toFixed(2)),
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [symptomLogs]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <LineChartIcon className="text-primary" />
            Your Progress
        </CardTitle>
        <CardDescription>
          Visualizing your logged symptoms over time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {chartData.length > 1 ? (
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
          <LineChart
            data={chartData}
            margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false}/>
            <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
            <YAxis domain={[0, 5]} allowDecimals={false} tickLine={false} axisLine={false} tickMargin={8}/>
            <ChartTooltip content={<ChartTooltipContent />} />
            <Legend />
            <Line
              type="monotone"
              dataKey="severity"
              stroke="var(--color-severity)"
              strokeWidth={2}
              dot={true}
            />
          </LineChart>
        </ChartContainer>
        ) : (
          <div className="flex items-center justify-center min-h-[200px] w-full">
            <p className="text-muted-foreground">Log more symptoms to see your progress chart.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
