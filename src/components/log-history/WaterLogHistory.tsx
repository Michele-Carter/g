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
import { GlassWater } from 'lucide-react';
import type { WaterLog } from '@/lib/types';
import { EditWaterLogDialog } from './EditWaterLogDialog';
import { DeleteWaterLogDialog } from './DeleteWaterLogDialog';

export function WaterLogHistory() {
  const { firestore, user } = useFirebase();

  const waterLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'waterLogs'),
      orderBy('date', 'desc')
    );
  }, [firestore, user]);

  const {
    data: waterLogs,
    isLoading,
    error,
  } = useCollection<WaterLog>(waterLogsQuery);

  const sortedLogs = useMemo(() => {
    if (!waterLogs) return [];
    return [...waterLogs].sort((a, b) => b.date.toMillis() - a.date.toMillis());
  }, [waterLogs]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GlassWater className="h-6 w-6 text-primary" /> Water Log History
        </CardTitle>
        <CardDescription>A record of your logged water intake.</CardDescription>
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
            <p className="text-muted-foreground">No water logs found.</p>
          </div>
        )}
        {!isLoading && !error && sortedLogs && sortedLogs.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead className="text-center">Volume (ml)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>{format(log.date.toDate(), 'PPP')}</TableCell>
                  <TableCell className="text-center">{log.volume.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end">
                      <EditWaterLogDialog log={log} />
                      <DeleteWaterLogDialog log={log} />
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
