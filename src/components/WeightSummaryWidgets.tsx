'use client';
import { useMemo } from 'react';
import { collection, query, orderBy } from 'firebase/firestore';
import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { TrendingDown, Dumbbell, Weight } from 'lucide-react';
import type { WeightLog } from '@/lib/types';

export function WeightSummaryWidgets() {
  const { firestore, user } = useFirebase();

  const weightLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'weightLogs'), orderBy('date', 'asc'));
  }, [firestore, user]);

  const { data: weightLogs, isLoading } = useCollection<WeightLog>(weightLogsQuery);

  const { startingWeight, currentWeight, weightLoss, weightLossPercentage } = useMemo(() => {
    if (!weightLogs || weightLogs.length === 0) {
      return { startingWeight: 0, currentWeight: 0, weightLoss: 0, weightLossPercentage: 0 };
    }

    const firstLog = weightLogs[0];
    const lastLog = weightLogs[weightLogs.length - 1];

    const startingWeight = firstLog.weight;
    const currentWeight = lastLog.weight;
    const weightLoss = startingWeight - currentWeight;
    const weightLossPercentage = startingWeight > 0 ? (weightLoss / startingWeight) * 100 : 0;

    return { startingWeight, currentWeight, weightLoss, weightLossPercentage };
  }, [weightLogs]);

  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex flex-col items-start gap-2 text-lg sm:flex-row sm:items-center sm:text-lg">
            <Dumbbell className="h-5 w-5 text-primary" />
            Starting
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-lg font-bold">...</p>
          ) : (
            <p className="text-lg font-bold tracking-tighter">
              {startingWeight.toFixed(1)} <span className="text-xs font-medium text-muted-foreground">kgs</span>
            </p>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex flex-col items-start gap-2 text-lg sm:flex-row sm:items-center sm:text-lg">
            <Weight className="h-5 w-5 text-primary" />
            Current
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-lg font-bold">...</p>
          ) : (
            <p className="text-lg font-bold tracking-tighter">
              {currentWeight.toFixed(1)} <span className="text-xs font-medium text-muted-foreground">kgs</span>
            </p>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex flex-col items-start gap-2 text-lg sm:flex-row sm:items-center sm:text-lg">
            <TrendingDown className="h-5 w-5 text-primary" />
            Loss
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-lg font-bold">...</p>
          ) : (
            <p className="text-lg font-bold tracking-tighter">
              {weightLoss.toFixed(1)} <span className="text-xs font-medium text-muted-foreground">kgs</span>
              {weightLoss > 0 && (
                <span className="text-xs font-medium text-muted-foreground ml-1">({weightLossPercentage.toFixed(1)}%)</span>
              )}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
