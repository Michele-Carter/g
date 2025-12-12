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
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Dumbbell className="h-5 w-5 text-primary" />
            Starting Weight
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-2xl font-bold">Loading...</p>
          ) : (
            <p className="text-xl sm:text-2xl font-bold tracking-tighter">
              {startingWeight.toFixed(1)} <span className="text-base font-medium text-muted-foreground">kgs</span>
            </p>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Weight className="h-5 w-5 text-primary" />
            Current Weight
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-2xl font-bold">Loading...</p>
          ) : (
            <p className="text-xl sm:text-2xl font-bold tracking-tighter">
              {currentWeight.toFixed(1)} <span className="text-base font-medium text-muted-foreground">kgs</span>
            </p>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingDown className="h-5 w-5 text-primary" />
            Weight Loss
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p className="text-2xl font-bold">Loading...</p>
          ) : (
            <p className="text-xl sm:text-2xl font-bold tracking-tighter">
              {weightLoss.toFixed(1)} <span className="text-base font-medium text-muted-foreground">kgs</span>
              {weightLoss > 0 && (
                <span className="text-sm font-medium text-muted-foreground ml-2">({weightLossPercentage.toFixed(1)}%)</span>
              )}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
