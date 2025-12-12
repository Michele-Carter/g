'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  addDoc,
  collection,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { useFirebase } from '@/firebase';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import {
  Scale,
  Beef,
  Flame,
  PersonStanding,
  Camera,
  Syringe,
  PlusCircle,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { useState, useTransition, useEffect } from 'react';
import { getStorage, ref, uploadString, getDownloadURL } from 'firebase/storage';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Calendar } from './ui/calendar';

const getLogSchema = (logType: string) => {
  switch (logType) {
    case 'weight':
      return z.object({
        date: z.date(),
        weight: z.coerce.number().min(1, 'Weight is required'),
      });
    // Other cases can be added here
    default:
      return z.object({});
  }
};

const logTypeDetails = {
  weight: {
    title: 'Log Weight',
    description: 'Add a new weight entry.',
    icon: <Scale className="h-6 w-6" />,
    collectionName: 'weightLogs',
  },
  protein: {
    title: 'Log Protein',
    description: 'Add a new protein intake entry.',
    icon: <Beef className="h-6 w-6" />,
    collectionName: 'proteinLogs',
  },
  calories: {
    title: 'Log Calories',
    description: 'Add a new calorie intake entry.',
    icon: <Flame className="h-6 w-6" />,
    collectionName: 'calorieLogs',
  },
  measurements: {
    title: 'Log Measurements',
    description: 'Add a new body measurement entry.',
    icon: <PersonStanding className="h-6 w-6" />,
    collectionName: 'measurementLogs',
  },
  photos: {
    title: 'Log Photo',
    description: 'Add a new progress photo.',
    icon: <Camera className="h-6 w-6" />,
    collectionName: 'photoLogs',
  },
  shots: {
    title: 'Log Shot',
    description: 'Add a new shot entry.',
    icon: <Syringe className="h-6 w-6" />,
    collectionName: 'shotLogs',
  },
};

type AddLogDialogProps = {
  logType: 'weight'; // Currently only supporting weight
};

export function AddLogDialog({ logType }: AddLogDialogProps) {
  const [open, setOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const { firestore, user } = useFirebase();
  const { toast } = useToast();

  const formSchema = getLogSchema(logType);
  type FormSchemaType = z.infer<typeof formSchema>;

  const form = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    if (open) {
      form.reset({
        date: new Date(),
        weight: '' as any,
      });
    }
  }, [open, form]);

  const onSubmit = (values: FormSchemaType) => {
    startTransition(async () => {
      if (!user) {
        toast({
          variant: 'destructive',
          title: 'Not Authenticated',
          description: 'You must be logged in to add a log.',
        });
        return;
      }
      
      let dataToSave: any = {
        ...values,
        date: Timestamp.fromDate(values.date),
        createdAt: serverTimestamp(),
        userId: user.uid,
      };

      try {
        const collectionRef = collection(
          firestore,
          'users',
          user.uid,
          logTypeDetails[logType].collectionName
        );
        addDoc(collectionRef, dataToSave).catch(error => {
          console.error("Error adding document: ", error)
        });
        toast({
          title: 'Log Added',
          description: 'Your entry has been saved successfully.',
        });
        setOpen(false);
      } catch (error: any) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error.message,
        });
      }
    });
  };

  const details = logTypeDetails[logType];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon">
          <PlusCircle className="h-6 w-6" />
          <span className="sr-only">Add Log</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {details.icon}
            {details.title}
          </DialogTitle>
          <DialogDescription>
            {details.description}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date</FormLabel>
                  <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={'outline'}
                          className={cn(
                            'w-full justify-start text-left font-normal',
                            !field.value && 'text-muted-foreground'
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {field.value ? format(field.value, 'PPP') : <span>Pick a date</span>}
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={(date) => {
                          field.onChange(date);
                          setCalendarOpen(false);
                        }}
                        disabled={(date) =>
                          date > new Date() || date < new Date('1900-01-01')
                        }
                        captionLayout="dropdown-nav"
                        fromYear={2020}
                        toYear={2030}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />

            {logType === 'weight' && (
              <FormField
                control={form.control}
                name="weight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weight (kgs)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            
            <DialogFooter>
              <Button type="submit" disabled={isPending}>
                {isPending ? 'Saving...' : 'Save Entry'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
