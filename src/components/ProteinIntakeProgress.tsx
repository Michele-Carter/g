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
import { Beef } from 'lucide-react';
import type { ProteinLog } from '@/lib/types';
import { startOfDay, endOfDay } from 'date-fns';
import { AddLogDialog } from './add-log-dialog';

const DAILY_GOAL_GRAMS = 100;

export function ProteinIntakeProgress({ showAddButton = false }: { showAddButton?: boolean }) {
  const { firestore, user } = useFirebase();

  const { startOfToday, endOfToday } = useMemo(() => {
    const today = new Date();
    return {
      startOfToday: startOfDay(today),
      endOfToday: endOfDay(today),
    };
  }, []);

  const proteinLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'proteinLogs'),
      where('date', '>=', Timestamp.fromDate(startOfToday)),
      where('date', '<=', Timestamp.fromDate(endOfToday))
    );
  }, [firestore, user, startOfToday, endOfToday]);

  const { data: proteinLogs, isLoading } = useCollection<ProteinLog>(proteinLogsQuery);

  const { totalProtein, percentage } = useMemo(() => {
    if (!proteinLogs) {
      return { totalProtein: 0, percentage: 0 };
    }
    const total = proteinLogs.reduce((acc, log) => acc + log.protein, 0);
    return {
      totalProtein: total,
      percentage: (total / DAILY_GOAL_GRAMS) * 100,
    };
  }, [proteinLogs]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Beef className="h-5 w-5 text-muted-foreground" />
            Today's Protein
          </CardTitle>
          <CardDescription>
            Goal: {DAILY_GOAL_GRAMS}g
          </CardDescription>
        </div>
        {showAddButton && <AddLogDialog logType="protein" />}
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p>Loading progress...</p>
        ) : (
          <div className="space-y-2">
            <Progress value={percentage} />
            <p className="text-sm text-right text-muted-foreground">
              {totalProtein.toLocaleString()} / {DAILY_GOAL_GRAMS.toLocaleString()} g
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
