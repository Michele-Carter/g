'use client';

import { useMemo } from 'react';
import {
  collection,
  query,
  orderBy,
} from 'firebase/firestore';
import { format } from 'date-fns';
import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Scale } from 'lucide-react';
import { AddLogDialog } from './add-log-dialog';
import type { WeightLog } from '@/lib/types';

const chartConfig = {
  weight: {
    label: 'Weight (kgs)',
    color: 'hsl(var(--chart-1))',
  },
};

export function WeightLossChart() {
  const { firestore, user } = useFirebase();

  const weightLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'weightLogs'),
      orderBy('date', 'asc')
    );
  }, [firestore, user]);

  const {
    data: weightLogs,
    isLoading,
    error,
  } = useCollection<WeightLog>(weightLogsQuery);

  const chartData = useMemo(() => {
    if (!weightLogs) return [];
    return weightLogs.map((log) => ({
      date: format(log.date.toDate(), 'MMM d'),
      weight: log.weight,
    }));
  }, [weightLogs]);

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1.5">
          <CardTitle className="flex items-center gap-2">
            <Scale className="h-6 w-6 text-primary" /> Weight Progress
          </CardTitle>
          <CardDescription>
            Here is a visual representation of your weight over time.
          </CardDescription>
        </div>
        <AddLogDialog logType="weight" />
      </CardHeader>
      <CardContent className="flex-grow flex items-center justify-center">
        {isLoading && <p>Loading chart data...</p>}
        {error && (
          <p className="text-destructive">
            Error loading chart data: {error.message}
          </p>
        )}
        {!isLoading && !error && chartData.length === 0 && (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <p className="text-muted-foreground">
              No weight logs found.
            </p>
            <p className="text-muted-foreground">Click the '+' button to add your first entry.</p>
          </div>
        )}
        {!isLoading &&
          !error &&
          chartData.length > 0 && (
            <ChartContainer
              config={chartConfig}
              className="min-h-[200px] w-full h-full"
            >
              <LineChart
                accessibilityLayer
                data={chartData}
                margin={{
                  left: 12,
                  right: 12,
                }}
              >
                <defs>
                  <linearGradient id="colorWeight" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                <YAxis
                  domain={['dataMin - 5', 'dataMax + 5']}
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickCount={3}
                  width={30}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Line
                  dataKey="weight"
                  stroke="url(#colorWeight)"
                  strokeWidth={3}
                  dot={{
                    r: 4,
                    fill: 'hsl(var(--primary))',
                    stroke: 'hsl(var(--background))',
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 6,
                    fill: 'hsl(var(--primary))'
                  }}
                />
              </LineChart>
            </ChartContainer>
          )}
      </CardContent>
    </Card>
  );
}
