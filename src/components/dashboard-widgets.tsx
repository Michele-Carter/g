'use client';
import { useMemo } from 'react';
import { collection, query, orderBy } from 'firebase/firestore';
import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Syringe, TrendingDown, CalendarClock } from 'lucide-react';
import type { WeightLog, ShotLog } from '@/lib/types';
import { AddLogDialog } from './add-log-dialog';
import { differenceInDays, addDays } from 'date-fns';
import { InfoCard } from './info-card';
import { cn } from '@/lib/utils';


export function TotalWeightLost() {
  const { firestore, user } = useFirebase();

  const weightLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'weightLogs'), orderBy('date', 'asc'));
  }, [firestore, user]);

  const { data: weightLogs, isLoading } = useCollection<WeightLog>(weightLogsQuery);

  const { totalWeightLost, weightLossPercentage } = useMemo(() => {
    if (!weightLogs || weightLogs.length < 1) {
      return { totalWeightLost: 0, weightLossPercentage: 0 };
    }
    
    const sortedLogs = [...weightLogs].sort((a, b) => a.date.toMillis() - b.date.toMillis());
    const initialWeight = sortedLogs[0].weight;
    const currentWeight = sortedLogs[sortedLogs.length - 1].weight;

    const totalWeightLost = initialWeight - currentWeight;
    const weightLossPercentage = initialWeight > 0 ? (totalWeightLost / initialWeight) * 100 : 0;

    return { totalWeightLost, weightLossPercentage };
  }, [weightLogs]);

  return (
    <Card className="flex flex-col flex-grow">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1.5">
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="h-6 w-6 text-primary" />
            Total Weight Lost
          </CardTitle>
          <CardDescription>
            Difference from your starting weight.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-2xl font-bold">Loading...</p>
        ) : (
          <p className="text-4xl font-bold tracking-tighter">
            {totalWeightLost.toFixed(1)} <span className="text-lg font-medium text-muted-foreground">kgs</span>
             {totalWeightLost > 0 && (
                <span className="text-base font-medium text-muted-foreground ml-2">({weightLossPercentage.toFixed(1)}%)</span>
              )}
          </p>
        )}
      </CardContent>
    </Card>
  );
}


export function TotalShots() {
  const { firestore, user } = useFirebase();

  const shotLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'shotLogs'), orderBy('date', 'desc'));
  }, [firestore, user]);

  const { data: shotLogs, isLoading } = useCollection<ShotLog>(shotLogsQuery);

  const daysUntilNextShot = useMemo(() => {
    if (!shotLogs || shotLogs.length === 0) {
      return null;
    }
    const lastShotDate = shotLogs[0].date.toDate();
    const nextShotDate = addDays(lastShotDate, 7);
    return differenceInDays(nextShotDate, new Date());
  }, [shotLogs]);
  
  const DueDateText = () => {
    if (daysUntilNextShot === null) {
      return null;
    }
  
    if (daysUntilNextShot === 0) {
      return <span className="text-green-400">Your shot is due today</span>;
    }
  
    if (daysUntilNextShot < 0) {
      const overdueDays = Math.abs(daysUntilNextShot);
      return (
        <span className="text-green-400">
          Overdue by <span className="text-[1.3em] font-bold">{overdueDays}</span> day{overdueDays !== 1 ? 's' : ''}
        </span>
      );
    }
  
    return (
      <span className="text-muted-foreground">
        Next shot due in {daysUntilNextShot} day{daysUntilNextShot !== 1 ? 's' : ''}
      </span>
    );
  };
  

  return (
    <Card className="flex flex-col flex-grow">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1.5">
          <CardTitle className="flex items-center gap-2">
            <Syringe className="h-6 w-6 text-primary" />
            Total Shots
          </CardTitle>
          <CardDescription>
            Total number of shots you've logged.
          </CardDescription>
        </div>
        <AddLogDialog logType="shots" />
      </CardHeader>
      <CardContent className="flex flex-col justify-end flex-grow">
        {isLoading ? (
            <p className="text-2xl font-bold">Loading...</p>
        ) : (
          <div className="flex items-baseline justify-between">
            <p className="text-4xl font-bold tracking-tighter">
                {shotLogs?.length || 0}
            </p>
            <div className="text-sm">
                <DueDateText />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
