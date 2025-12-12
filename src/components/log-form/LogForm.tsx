'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  addDoc,
  collection,
  serverTimestamp,
  Timestamp,
  doc,
  updateDoc,
} from 'firebase/firestore';
import { useFirebase } from '@/firebase';
import { Button } from '@/components/ui/button';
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
  Upload,
  Syringe,
  GlassWater,
  Calendar as CalendarIcon,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState, useTransition, useEffect } from 'react';
import {
  getStorage,
  ref,
  uploadString,
  getDownloadURL,
} from 'firebase/storage';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Calendar } from '@/components/ui/calendar';
import type { WeightLog, ShotLog, WaterLog, ProteinLog } from '@/lib/types';

const getLogSchema = (logType: string) => {
  switch (logType) {
    case 'weight':
      return z.object({
        date: z.date(),
        weight: z.coerce.number().min(1, 'Weight is required'),
      });
    case 'protein':
      return z.object({
        date: z.date(),
        protein: z.coerce.number().min(1, 'Protein is required'),
      });
    case 'calories':
      return z.object({
        date: z.date(),
        calories: z.coerce.number().min(1, 'Calories are required'),
      });
    case 'measurements':
      return z.object({
        date: z.date(),
        chest: z.coerce.number().optional(),
        waist: z.coerce.number().optional(),
        hips: z.coerce.number().optional(),
        leftUpperArm: z.coerce.number().optional(),
        rightUpperArm: z.coerce.number().optional(),
        leftThigh: z.coerce.number().optional(),
        rightThigh: z.coerce.number().optional(),
        leftCalf: z.coerce.number().optional(),
        rightCalf: z.coerce.number().optional(),
      });
    case 'photos':
      return z.object({
        date: z.date(),
        photo: z.any().refine((file) => file, 'Photo is required.'),
        notes: z.string().optional(),
      });
    case 'shots':
      return z.object({
        date: z.date(),
        dose: z.coerce.number().min(0.1, 'Dose is required'),
      });
    case 'water':
      return z.object({
        date: z.date(),
        volume: z.coerce.number().min(1, 'Volume is required'),
      });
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
  water: {
    title: 'Log Water',
    description: 'Add a new water intake entry.',
    icon: <GlassWater className="h-6 w-6" />,
    collectionName: 'waterLogs',
  },
};

type LogFormProps = {
  logType: keyof typeof logTypeDetails;
  onSave?: () => void;
  logToEdit?: any; // Using any for now to accommodate different log types
};

export function LogForm({ logType, onSave, logToEdit }: LogFormProps) {
  const [isPending, startTransition] = useTransition();
  const { firestore, user } = useFirebase();
  const { toast } = useToast();
  const router = useRouter();
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);

  const formSchema = getLogSchema(logType);
  type FormSchemaType = z.infer<typeof formSchema>;

  const defaultValues: Partial<FormSchemaType> = logToEdit
    ? {
        ...logToEdit,
        date: logToEdit.date.toDate(),
      }
    : {
        date: new Date(),
        ...(['weight', 'protein', 'calories', 'chest', 'waist', 'hips', 'leftUpperArm', 'rightUpperArm', 'leftThigh', 'rightThigh', 'leftCalf', 'rightCalf', 'dose', 'volume'].reduce(
          (acc, key) => {
            if (formSchema.shape.hasOwnProperty(key)) {
              (acc as any)[key] = '';
            }
            return acc;
          },
          {}
        )),
        ...(logType === 'photos' ? { photo: null, notes: '' } : {}),
      };


  const form = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: defaultValues as any,
  });

  useEffect(() => {
     if (logToEdit) {
      form.reset({
        ...logToEdit,
        date: logToEdit.date.toDate(),
      });
    } else {
      form.reset({
        date: new Date(),
        ...(['weight', 'protein', 'calories', 'chest', 'waist', 'hips', 'leftUpperArm', 'rightUpperArm', 'leftThigh', 'rightThigh', 'leftCalf', 'rightCalf', 'dose', 'volume'].reduce(
          (acc, key) => {
            if (formSchema.shape.hasOwnProperty(key)) {
              (acc as any)[key] = '';
            }
            return acc;
          },
          {}
        )),
        ...(logType === 'photos' ? { photo: null, notes: '' } : {}),
      } as any);
    }
  }, [logType, form, logToEdit]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
        form.setValue('photo', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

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
        updatedAt: serverTimestamp(),
        userId: user.uid,
      };
      
      if (!logToEdit) {
        dataToSave.createdAt = serverTimestamp();
      }


      try {
        if (logType === 'photos' && values.photo) {
          // This part is unchanged for editing for now, assumes new photo upload on edit
          const storage = getStorage();
          const photoRef = ref(
            storage,
            `users/${user.uid}/photos/${new Date().getTime()}`
          );
          const uploadResult = await uploadString(
            photoRef,
            values.photo,
            'data_url'
          );
          const photoUrl = await getDownloadURL(uploadResult.ref);
          dataToSave.photoUrl = photoUrl;
          delete dataToSave.photo;
        }

        if (logToEdit && logToEdit.id) {
           const docRef = doc(
            firestore,
            'users',
            user.uid,
            logTypeDetails[logType].collectionName,
            logToEdit.id
          );
          await updateDoc(docRef, dataToSave);
           toast({
            title: 'Log Updated',
            description: 'Your entry has been updated successfully.',
          });

        } else {
          const collectionRef = collection(
            firestore,
            'users',
            user.uid,
            logTypeDetails[logType].collectionName
          );
          await addDoc(collectionRef, dataToSave);
          toast({
            title: 'Log Added',
            description: 'Your entry has been saved successfully.',
          });
          form.reset({ date: new Date(), ...(['weight', 'protein', 'dose', 'chest', 'waist', 'hips', 'leftUpperArm', 'rightUpperArm', 'leftThigh', 'rightThigh', 'leftCalf', 'rightCalf', 'volume'].reduce((acc, key) => ({...acc, [key]: ''}), {})) } as any);
        }


        if (onSave) {
          onSave(); // Close the dialog
        } else if (!logToEdit) {
           // Don't redirect on edit, only on new log from dedicated page
          // router.push('/'); 
        }
      } catch (error: any) {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: error.message,
        });
      }
    });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Date</FormLabel>
              <Popover>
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
                      {field.value ? (
                        format(field.value, 'PPP')
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    disabled={(date) =>
                      date > new Date() || date < new Date('1900-01-01')
                    }
                    captionLayout="dropdown-nav"
                    fromYear={2020}
                    toYear={new Date().getFullYear() + 5}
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
                  <Input type="number" step="0.1" {...field} value={field.value || ''} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        {logType === 'protein' && (
          <FormField
            control={form.control}
            name="protein"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Protein (grams)</FormLabel>
                <FormControl>
                  <Input type="number" {...field} value={field.value || ''} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        {logType === 'calories' && (
          <FormField
            control={form.control}
            name="calories"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Calories</FormLabel>
                <FormControl>
                  <Input type="number" {...field} value={field.value || ''} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        {logType === 'measurements' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <FormField
              control={form.control}
              name="chest"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Chest (in)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="waist"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Waist (in)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="hips"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hips (in)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="leftUpperArm"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Left Upper Arm (in)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="rightUpperArm"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Right Upper Arm (in)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="leftThigh"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Left Thigh (in)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="rightThigh"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Right Thigh (in)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="leftCalf"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Left Calf (in)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="rightCalf"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Right Calf (in)</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        )}
        {logType === 'photos' && (
          <>
            <FormField
              control={form.control}
              name="photo"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Photo</FormLabel>
                  <FormControl>
                    <div className="flex items-center justify-center w-full">
                      <label
                        htmlFor="dropzone-file"
                        className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-secondary"
                      >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          {photoPreview ? (
                            <img
                              src={photoPreview}
                              alt="Preview"
                              className="object-cover h-48 w-auto rounded-md"
                            />
                          ) : (
                            <>
                              <Upload className="w-8 h-8 mb-4 text-muted-foreground" />
                              <p className="mb-2 text-sm text-muted-foreground">
                                <span className="font-semibold">
                                  Click to upload
                                </span>{' '}
                                or drag and drop
                              </p>
                              <p className="text-xs text-muted-foreground">
                                PNG, JPG or GIF (MAX. 800x400px)
                              </p>
                            </>
                          )}
                        </div>
                        <Input
                          id="dropzone-file"
                          type="file"
                          className="hidden"
                          accept="image/*"
                          onChange={handlePhotoChange}
                        />
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Input placeholder="Optional notes..." {...field} value={field.value || ''} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        )}
        {logType === 'shots' && (
          <FormField
            control={form.control}
            name="dose"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Dose (e.g., mg or ml)</FormLabel>
                <FormControl>
                  <Input type="number" step="0.1" {...field} value={field.value || ''} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        {logType === 'water' && (
          <FormField
            control={form.control}
            name="volume"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Volume (ml)</FormLabel>
                <FormControl>
                  <Input type="number" step="50" {...field} value={field.value || ''} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? 'Saving...' : logToEdit ? 'Save Changes' : 'Save Entry'}
        </Button>
      </form>
    </Form>
  );
}
