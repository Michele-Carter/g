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
import { Scale } from 'lucide-react';
import type { WeightLog } from '@/lib/types';
import { EditWeightLogDialog } from './EditWeightLogDialog';
import { DeleteWeightLogDialog } from './DeleteWeightLogDialog';

export function WeightLogHistory() {
  const { firestore, user } = useFirebase();

  const weightLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'weightLogs'),
      orderBy('date', 'desc')
    );
  }, [firestore, user]);

  const {
    data: weightLogs,
    isLoading,
    error,
  } = useCollection<WeightLog>(weightLogsQuery);

  const sortedLogs = useMemo(() => {
    if (!weightLogs) return [];
    return [...weightLogs].sort((a, b) => b.date.toMillis() - a.date.toMillis());
  }, [weightLogs]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Scale className="h-6 w-6 text-primary" /> Weight Log History
        </CardTitle>
        <CardDescription>
          Here is a history of your weight log entries.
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
            <p className="text-muted-foreground">No weight logs found.</p>
          </div>
        )}
        {!isLoading && !error && sortedLogs && sortedLogs.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead className="whitespace-nowrap text-center">Weight (kgs)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>{format(log.date.toDate(), 'PPP')}</TableCell>
                  <TableCell className="text-center">{log.weight.toFixed(1)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <EditWeightLogDialog log={log} />
                      <DeleteWeightLogDialog log={log} />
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
