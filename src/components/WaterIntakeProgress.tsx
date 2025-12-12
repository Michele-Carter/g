'use client';
import { useMemo } from 'react';
import { collection, query, where, Timestamp } from 'firebase/firestore';
import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { GlassWater } from 'lucide-react';
import type { WaterLog } from '@/lib/types';
import { startOfDay, endOfDay } from 'date-fns';
import { AddLogDialog } from './add-log-dialog';

const DAILY_GOAL_ML = 2000;

export function WaterIntakeProgress({ showAddButton = false }: { showAddButton?: boolean }) {
  const { firestore, user } = useFirebase();

  const { startOfToday, endOfToday } = useMemo(() => {
    const today = new Date();
    return {
      startOfToday: startOfDay(today),
      endOfToday: endOfDay(today),
    };
  }, []);

  const waterLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'waterLogs'),
      where('date', '>=', Timestamp.fromDate(startOfToday)),
      where('date', '<=', Timestamp.fromDate(endOfToday))
    );
  }, [firestore, user, startOfToday, endOfToday]);

  const { data: waterLogs, isLoading } = useCollection<WaterLog>(waterLogsQuery);

  const { totalVolume, percentage } = useMemo(() => {
    if (!waterLogs) {
      return { totalVolume: 0, percentage: 0 };
    }
    const total = waterLogs.reduce((acc, log) => acc + log.volume, 0);
    return {
      totalVolume: total,
      percentage: (total / DAILY_GOAL_ML) * 100,
    };
  }, [waterLogs]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2 text-lg">
            <GlassWater className="h-5 w-5 text-muted-foreground" />
            Today's Water
          </CardTitle>
          <CardDescription>
            Goal: {DAILY_GOAL_ML / 1000}L
          </CardDescription>
        </div>
        {showAddButton && <AddLogDialog logType="water" />}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p>Loading progress...</p>
        ) : (
          <div className="space-y-2">
            <Progress value={percentage} />
            <p className="text-sm text-right text-muted-foreground">
              {totalVolume.toLocaleString()} / {DAILY_GOAL_ML.toLocaleString()} ml
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
