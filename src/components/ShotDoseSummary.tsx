'use client';
import { useMemo } from 'react';
import { collection, query } from 'firebase/firestore';
import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Syringe } from 'lucide-react';
import type { ShotLog } from '@/lib/types';

export function ShotDoseSummary() {
  const { firestore, user } = useFirebase();

  const shotLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(firestore, 'users', user.uid, 'shotLogs'));
  }, [firestore, user]);

  const { data: shotLogs, isLoading } = useCollection<ShotLog>(shotLogsQuery);

  const doseSummary = useMemo(() => {
    if (!shotLogs) {
      return {};
    }

    return shotLogs.reduce((acc, log) => {
      const dose = log.dose;
      acc[dose] = (acc[dose] || 0) + 1;
      return acc;
    }, {} as Record<number, number>);
  }, [shotLogs]);

  const sortedDoses = useMemo(() => {
    return Object.keys(doseSummary)
      .map(Number)
      .sort((a, b) => a - b);
  }, [doseSummary]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Syringe className="h-5 w-5 text-muted-foreground" />
          Shot Dose Summary
        </CardTitle>
        <CardDescription>
          A summary of how many shots of each dose you have taken.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p>Loading summary...</p>
        ) : sortedDoses.length === 0 ? (
          <p className="text-muted-foreground">No shots logged yet.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {sortedDoses.map((dose) => (
              <div key={dose} className="bg-card-foreground/5 p-4 rounded-lg text-center">
                <p className="text-sm text-muted-foreground">
                  {dose} dose
                </p>
                <p className="text-2xl font-bold">
                  {doseSummary[dose]}
                </p>
                <p className="text-sm text-muted-foreground">
                  {doseSummary[dose] > 1 ? 'shots' : 'shot'}
                </p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
