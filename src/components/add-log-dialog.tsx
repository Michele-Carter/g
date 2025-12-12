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
import { PlusCircle, Scale, Beef, Flame, PersonStanding, Camera, Syringe, GlassWater } from 'lucide-react';
import { LogForm } from '@/components/log-form';

const logTypeDetails = {
  weight: {
    title: 'Log Weight',
    description: 'Add a new weight entry.',
    icon: <Scale className="h-6 w-6 text-primary" />,
  },
  protein: {
    title: 'Log Protein',
    description: 'Add a new protein intake entry.',
    icon: <Beef className="h-6 w-6 text-primary" />,
  },
  calories: {
    title: 'Log Calories',
    description: 'Add a new calorie intake entry.',
    icon: <Flame className="h-6 w-6 text-primary" />,
  },
  measurements: {
    title: 'Log Measurements',
    description: 'Add a new body measurement entry.',
    icon: <PersonStanding className="h-6 w-6 text-primary" />,
  },
  photos: {
    title: 'Log Photo',
    description: 'Add a new progress photo.',
    icon: <Camera className="h-6 w-6 text-primary" />,
  },
  shots: {
    title: 'Log Shot',
    description: 'Add a new shot entry.',
    icon: <Syringe className="h-6 w-6 text-primary" />,
  },
  water: {
    title: 'Log Water',
    description: 'Add a new water intake entry.',
    icon: <GlassWater className="h-6 w-6 text-primary" />,
  }
};

type AddLogDialogProps = {
  logType: keyof typeof logTypeDetails;
};

export function AddLogDialog({ logType }: AddLogDialogProps) {
  const [open, setOpen] = useState(false);
  const details = logTypeDetails[logType];

  const handleSave = () => {
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <PlusCircle className="h-6 w-6 text-primary" />
          <span className="sr-only">Add Log</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {details.icon}
            {details.title}
          </DialogTitle>
          <DialogDescription>{details.description}</DialogDescription>
        </DialogHeader>
        {/* The key is crucial. It forces React to re-mount LogForm
            every time the dialog is opened, resetting its state. */}
        {open && <LogForm key={logType + String(open)} logType={logType} onSave={handleSave} />}
      </DialogContent>
    </Dialog>
  );
}
