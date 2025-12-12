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
import { Beef } from 'lucide-react';
import type { ProteinLog } from '@/lib/types';
import { EditProteinLogDialog } from './EditProteinLogDialog';
import { DeleteProteinLogDialog } from './DeleteProteinLogDialog';

export function ProteinLogHistory() {
  const { firestore, user } = useFirebase();

  const proteinLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, 'users', user.uid, 'proteinLogs'),
      orderBy('date', 'desc')
    );
  }, [firestore, user]);

  const {
    data: proteinLogs,
    isLoading,
    error,
  } = useCollection<ProteinLog>(proteinLogsQuery);

  const sortedLogs = useMemo(() => {
    if (!proteinLogs) return [];
    return [...proteinLogs].sort((a, b) => b.date.toMillis() - a.date.toMillis());
  }, [proteinLogs]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Beef className="h-6 w-6 text-primary" /> Protein Log History
        </CardTitle>
        <CardDescription>A record of your logged protein intake.</CardDescription>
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
            <p className="text-muted-foreground">No protein logs found.</p>
          </div>
        )}
        {!isLoading && !error && sortedLogs && sortedLogs.length > 0 && (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead className="text-center">Protein (g)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>{format(log.date.toDate(), 'PPP')}</TableCell>
                  <TableCell className="text-center">{log.protein.toLocaleString()}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end">
                      <EditProteinLogDialog log={log} />
                      <DeleteProteinLogDialog log={log} />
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
