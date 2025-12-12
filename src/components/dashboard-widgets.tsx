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
import { Syringe, TrendingDown } from 'lucide-react';
import type { WeightLog, ShotLog } from '@/lib/types';
import { AddLogDialog } from './add-log-dialog';

export function TotalWeightLost() {
  const { firestore, user } = useFirebase();

  const weightLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'weightLogs'));
  }, [firestore, user]);

  const { data: weightLogs, isLoading } = useCollection<WeightLog>(weightLogsQuery);

  const totalWeightLost = useMemo(() => {
    if (!weightLogs || weightLogs.length < 2) return 0;
    
    const sortedLogs = [...weightLogs].sort((a, b) => a.date.toMillis() - b.date.toMillis());
    const initialWeight = sortedLogs[0].weight;
    const currentWeight = sortedLogs[sortedLogs.length - 1].weight;

    return initialWeight - currentWeight;
  }, [weightLogs]);

  return (
    <Card>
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
    return query(collection(firestore, 'users', user.uid, 'shotLogs'));
  }, [firestore, user]);

  const { data: shotLogs, isLoading } = useCollection<ShotLog>(shotLogsQuery);
  
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1.5">
          <CardTitle className="flex items-center gap-2">
            <Syringe className="h-6 w-6 text-accent" />
            Total Shots
          </CardTitle>
          <CardDescription>
            Total number of shots you've logged.
          </CardDescription>
        </div>
        <AddLogDialog logType="shots" />
      </CardHeader>
      <CardContent>
        {isLoading ? (
            <p className="text-2xl font-bold">Loading...</p>
        ) : (
            <p className="text-4xl font-bold tracking-tighter">
                {shotLogs?.length || 0}
            </p>
        )}
      </CardContent>
    </Card>
  );
}
