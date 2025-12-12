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
import { Pencil, Beef } from 'lucide-react';
import { LogForm } from '@/components/log-form';
import type { ProteinLog } from '@/lib/types';

type EditProteinLogDialogProps = {
  log: ProteinLog;
};

export function EditProteinLogDialog({ log }: EditProteinLogDialogProps) {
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
            <Beef className="h-6 w-6 text-primary" />
            Edit Protein Log
          </DialogTitle>
          <DialogDescription>
            Update the details for this protein intake entry.
          </DialogDescription>
        </DialogHeader>
        <LogForm logType="protein" onSave={handleSave} logToEdit={log} />
      </DialogContent>
    </Dialog>
  );
}
