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
import { Flame } from 'lucide-react';
import type { CalorieLog } from '@/lib/types';
import { startOfDay, endOfDay } from 'date-fns';
import { AddLogDialog } from './add-log-dialog';

const DAILY_GOAL_CALORIES = 2000;

export function CalorieIntakeProgress({ showAddButton = false }: { showAddButton?: boolean }) {
  const { firestore, user } = useFirebase();

  const { startOfToday, endOfToday } = useMemo(() => {
    const today = new Date();
    return {
      startOfToday: startOfDay(today),
      endOfToday: endOfDay(today),
    };
  }, []);

  const calorieLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'calorieLogs'),
      where('date', '>=', Timestamp.fromDate(startOfToday)),
      where('date', '<=', Timestamp.fromDate(endOfToday))
    );
  }, [firestore, user, startOfToday, endOfToday]);

  const { data: calorieLogs, isLoading } = useCollection<CalorieLog>(calorieLogsQuery);

  const { totalCalories, percentage } = useMemo(() => {
    if (!calorieLogs) {
      return { totalCalories: 0, percentage: 0 };
    }
    const total = calorieLogs.reduce((acc, log) => acc + log.calories, 0);
    return {
      totalCalories: total,
      percentage: (total / DAILY_GOAL_CALORIES) * 100,
    };
  }, [calorieLogs]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Flame className="h-5 w-5 text-muted-foreground" />
            Today's Calories
          </CardTitle>
          <CardDescription>
            Goal: {DAILY_GOAL_CALORIES.toLocaleString()}
          </CardDescription>
        </div>
        {showAddButton && <AddLogDialog logType="calories" />}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p>Loading progress...</p>
        ) : (
          <div className="space-y-2">
            <Progress value={percentage} />
            <p className="text-sm text-right text-muted-foreground">
              {totalCalories.toLocaleString()} / {DAILY_GOAL_CALORIES.toLocaleString()}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
