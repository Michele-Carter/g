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
import { PersonStanding, TrendingDown } from 'lucide-react';
import type { MeasurementLog } from '@/lib/types';

const measurementLabels = {
    chest: 'Chest',
    waist: 'Waist',
    hips: 'Hips',
    leftUpperArm: 'Left Upper Arm',
    rightUpperArm: 'Right Upper Arm',
    leftThigh: 'Left Thigh',
    rightThigh: 'Right Thigh',
    leftCalf: 'Left Calf',
    rightCalf: 'Right Calf'
};

type MeasurementKey = keyof typeof measurementLabels;

export function MeasurementSummaryWidgets() {
  const { firestore, user } = useFirebase();

  const measurementLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'measurementLogs'), orderBy('date', 'asc'));
  }, [firestore, user]);

  const { data: measurementLogs, isLoading } = useCollection<MeasurementLog>(measurementLogsQuery);

  const { startingMeasurements, currentMeasurements, changes } = useMemo(() => {
    if (!measurementLogs || measurementLogs.length === 0) {
      return { startingMeasurements: null, currentMeasurements: null, changes: {} };
    }

    const firstLog = measurementLogs[0];
    const lastLog = measurementLogs[measurementLogs.length - 1];

    const changes: Partial<Record<MeasurementKey, { diff: number; percentage: number }>> = {};

    Object.keys(measurementLabels).forEach(keyStr => {
        const key = keyStr as MeasurementKey;
        const startValue = firstLog[key] || 0;
        const currentValue = lastLog[key] || 0;

        if (startValue > 0) {
            const diff = startValue - currentValue;
            const percentage = (diff / startValue) * 100;
            changes[key] = { diff, percentage };
        } else {
            changes[key] = { diff: 0, percentage: 0 };
        }
    });

    return { startingMeasurements: firstLog, currentMeasurements: lastLog, changes };
  }, [measurementLogs]);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <PersonStanding className="h-5 w-5 text-muted-foreground" />
            Starting Measurements
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p>Loading...</p>
          ) : !startingMeasurements ? (
            <p className="text-muted-foreground">No logs yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {Object.keys(measurementLabels).map(keyStr => {
                const key = keyStr as MeasurementKey;
                return (
                    <div key={key}>
                        <p className="text-sm text-muted-foreground">{measurementLabels[key]}</p>
                        <p className="font-bold tracking-tighter">
                            {startingMeasurements[key]?.toFixed(1)} <span className="text-xs font-medium text-muted-foreground">in</span>
                        </p>
                    </div>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <TrendingDown className="h-5 w-5 text-muted-foreground" />
            Current Measurements
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <p>Loading...</p>
          ) : !currentMeasurements ? (
             <p className="text-muted-foreground">No logs yet.</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              {Object.keys(measurementLabels).map(keyStr => {
                 const key = keyStr as MeasurementKey;
                 const change = changes[key];
                 return (
                    <div key={key}>
                        <p className="text-sm text-muted-foreground">{measurementLabels[key]}</p>
                        <p className="font-bold tracking-tighter">
                            {currentMeasurements[key]?.toFixed(1)} <span className="text-xs font-medium text-muted-foreground">in</span>
                            {change && change.diff > 0 && (
                                <span className="text-xs font-medium text-green-400 ml-2">
                                    (-{change.percentage.toFixed(1)}%)
                                </span>
                            )}
                             {change && change.diff < 0 && (
                                <span className="text-xs font-medium text-red-400 ml-2">
                                    (+{Math.abs(change.percentage).toFixed(1)}%)
                                </span>
                            )}
                        </p>
                    </div>
                 )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
