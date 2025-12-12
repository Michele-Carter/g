'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Pencil, Syringe } from 'lucide-react';
import { LogForm } from '@/components/log-form';
import type { ShotLog } from '@/lib/types';

type EditShotLogDialogProps = {
  log: ShotLog;
};

export function EditShotLogDialog({ log }: EditShotLogDialogProps) {
  const [open, setOpen] = useState(false);

  const handleSave = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <Pencil className="h-4 w-4" />
          <span className="sr-only">Edit Log</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Syringe className="h-6 w-6 text-primary" />
            Edit Shot Log
          </DialogTitle>
          <DialogDescription>
            Update the details for this shot entry.
          </DialogDescription>
        </DialogHeader>
        <LogForm logType="shots" onSave={handleSave} logToEdit={log} />
      </DialogContent>
    </Dialog>
  );
}
