'use client';

import { useMemo } from 'react';
import { collection, query, orderBy } from 'firebase/firestore';
import { format } from 'date-fns';
import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Flame } from 'lucide-react';
import type { CalorieLog } from '@/lib/types';
import { EditCalorieLogDialog } from './EditCalorieLogDialog';
import { DeleteCalorieLogDialog } from './DeleteCalorieLogDialog';

export function CalorieLogHistory() {
  const { firestore, user } = useFirebase();

  const calorieLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'calorieLogs'),
      orderBy('date', 'desc')
    );
  }, [firestore, user]);

  const {
    data: calorieLogs,
    isLoading,
    error,
  } = useCollection<CalorieLog>(calorieLogsQuery);

  const sortedLogs = useMemo(() => {
    if (!calorieLogs) return [];
    return [...calorieLogs].sort((a, b) => b.date.toMillis() - a.date.toMillis());
  }, [calorieLogs]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Flame className="h-6 w-6 text-primary" /> Calorie Log History
        </CardTitle>
        <CardDescription>
          A record of your logged calorie intake.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading && <p>Loading history...</p>}
        {error && (
          <p className="text-destructive">
            Error loading history: {error.message}
          </p>
        )}
        {!isLoading && !error && (!sortedLogs || sortedLogs.length === 0) && (
          <div className="flex flex-col items-center justify-center h-48 text-center">
            <p className="text-muted-foreground">No calorie logs found.</p>
          </div>
        )}
        {!isLoading && !error && sortedLogs && sortedLogs.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead className="text-center">Calories</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>{format(log.date.toDate(), 'PPP')}</TableCell>
                  <TableCell className="text-center">{log.calories.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end">
                      <EditCalorieLogDialog log={log} />
                      <DeleteCalorieLogDialog log={log} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
