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
import { Syringe, CalendarClock } from 'lucide-react';
import type { ShotLog } from '@/lib/types';
import { differenceInDays, addDays } from 'date-fns';
import { InfoCard } from './info-card';

export function ShotDoseSummary() {
  const { firestore, user } = useFirebase();

  const shotLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'shotLogs'),
      orderBy('date', 'desc')
    );
  }, [firestore, user]);

  const { data: shotLogs, isLoading } = useCollection<ShotLog>(shotLogsQuery);

  const { doseSummary, daysUntilNextShot } = useMemo(() => {
    if (!shotLogs) {
      return { doseSummary: {}, daysUntilNextShot: null };
    }

    const summary = shotLogs.reduce(
      (acc, log) => {
        const dose = log.dose;
        acc[dose] = (acc[dose] || 0) + 1;
        return acc;
      },
      {} as Record<number, number>
    );

    let daysRemaining = null;
    if (shotLogs.length > 0) {
      const lastShotDate = shotLogs[0].date.toDate();
      const nextShotDate = addDays(lastShotDate, 7);
      const diff = differenceInDays(nextShotDate, new Date());
      daysRemaining = diff < 0 ? diff : Math.max(0, diff);
    }

    return { doseSummary: summary, daysUntilNextShot: daysRemaining };
  }, [shotLogs]);

  const sortedDoses = useMemo(() => {
    return Object.keys(doseSummary)
      .map(Number)
      .sort((a, b) => a - b);
  }, [doseSummary]);

  const DueDateText = () => {
    if (daysUntilNextShot === null) {
      return <>N/A</>;
    }
    if (daysUntilNextShot === 0) {
      return <span className="text-green-400">Today</span>;
    }
    if (daysUntilNextShot < 0) {
      const overdueDays = Math.abs(daysUntilNextShot);
      return (
        <span className="text-green-400">
          Overdue by {overdueDays} day{overdueDays !== 1 ? 's' : ''}
        </span>
      );
    }
    return (
      <>
        {daysUntilNextShot} day{daysUntilNextShot !== 1 ? 's' : ''}
      </>
    );
  };

  const dueDateDescription = () => {
    if (daysUntilNextShot === null) {
      return 'Log your first shot to start tracking.';
    }
    return 'Shots are recommended every 7 days.';
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Syringe className="h-5 w-5 text-primary" />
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
                <div
                  key={dose}
                  className="bg-card-foreground/5 p-4 rounded-lg text-center"
                >
                  <p className="text-sm text-muted-foreground">{dose} dose</p>
                  <p className="text-2xl font-bold">{doseSummary[dose]}</p>
                  <p className="text-sm text-muted-foreground">
                    {doseSummary[dose] > 1 ? 'shots' : 'shot'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      {isLoading ? (
         <Card><CardContent><p>Loading...</p></CardContent></Card>
      ): (
        <InfoCard
            icon={<CalendarClock className="h-6 w-6 text-primary" />}
            title="Next Shot Due"
            value={<DueDateText />}
            description={dueDateDescription()}
        />
      )}
    </div>
  );
}
