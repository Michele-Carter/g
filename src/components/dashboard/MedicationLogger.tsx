"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Pill } from "lucide-react";
import { DatePicker } from "../ui/date-picker";
import type { MedicationLog } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  date: z.date({ required_error: "A date is required." }),
  dosage: z.string().min(1, "Dosage is required."),
});

type MedicationLoggerProps = {
  onLog: (data: Omit<MedicationLog, 'id' | 'type' | 'medication'>) => void;
};

export function MedicationLogger({ onLog }: MedicationLoggerProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      date: new Date(),
    }
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onLog({ ...values, medication: "GLP-1 Agonist" });
    toast({ title: "Medication Logged", description: "Your dose has been saved." });
    form.reset({date: new Date()});
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Pill className="text-primary" />
          Log Medication
        </CardTitle>
        <CardDescription>Record your GLP-1 medication dose.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="dosage"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dosage</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a dosage" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="0.25 mg">0.25 mg</SelectItem>
                      <SelectItem value="0.5 mg">0.5 mg</SelectItem>
                      <SelectItem value="1.0 mg">1.0 mg</SelectItem>
                      <SelectItem value="1.7 mg">1.7 mg</SelectItem>
                      <SelectItem value="2.4 mg">2.4 mg</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Controller
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date</FormLabel>
                   <DatePicker date={field.value} setDate={field.onChange} />
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full">Log Dose</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
