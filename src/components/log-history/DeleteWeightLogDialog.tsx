'use client';

import { doc, deleteDoc } from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Trash2 } from 'lucide-react';
import { useFirebase } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import type { WeightLog } from '@/lib/types';
import { useState } from 'react';

type DeleteWeightLogDialogProps = {
  log: WeightLog;
};

export function DeleteWeightLogDialog({ log }: DeleteWeightLogDialogProps) {
  const [open, setOpen] = useState(false);
  const { firestore, user } = useFirebase();
  const { toast } = useToast();

  const handleDelete = async () => {
    if (!user || !log.id) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'You must be logged in to delete an entry.',
      });
      return;
    }

    try {
      const docRef = doc(firestore, 'users', user.uid, 'weightLogs', log.id);
      await deleteDoc(docRef);
      toast({
        title: 'Log Entry Deleted',
        description: 'The weight entry has been successfully removed.',
      });
      setOpen(false);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Deletion Failed',
        description: error.message || 'Could not delete the log entry.',
      });
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Trash2 className="h-4 w-4 text-destructive" />
          <span className="sr-only">Delete Log</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete this
            weight log entry from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
