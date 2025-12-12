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
import { Syringe } from 'lucide-react';
import type { ShotLog } from '@/lib/types';
import { EditShotLogDialog } from './EditShotLogDialog';
import { DeleteShotLogDialog } from './DeleteShotLogDialog';

export function ShotLogHistory() {
  const { firestore, user } = useFirebase();

  const shotLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'shotLogs'),
      orderBy('date', 'desc')
    );
  }, [firestore, user]);

  const {
    data: shotLogs,
    isLoading,
    error,
  } = useCollection<ShotLog>(shotLogsQuery);

  const sortedLogs = useMemo(() => {
    if (!shotLogs) return [];
    return [...shotLogs].sort((a, b) => b.date.toMillis() - a.date.toMillis());
  }, [shotLogs]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Syringe className="h-6 w-6 text-primary" /> Shot History
        </CardTitle>
        <CardDescription>A record of your logged shots.</CardDescription>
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
            <p className="text-muted-foreground">No shot logs found.</p>
          </div>
        )}
        {!isLoading && !error && sortedLogs && sortedLogs.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead className="text-center">Dose</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>{format(log.date.toDate(), 'PPP')}</TableCell>
                  <TableCell className="text-center">{log.dose}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end">
                      <EditShotLogDialog log={log} />
                      <DeleteShotLogDialog log={log} />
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
