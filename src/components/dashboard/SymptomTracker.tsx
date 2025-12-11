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
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { HeartPulse } from "lucide-react";
import { DatePicker } from "../ui/date-picker";
import type { SymptomLog } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  date: z.date({ required_error: "A date is required." }),
  symptom: z.string().min(3, "Symptom is required."),
  severity: z.number().min(1).max(5),
  notes: z.string().optional(),
});

type SymptomTrackerProps = {
  onLog: (data: Omit<SymptomLog, 'id' | 'type'>) => void;
};

export function SymptomTracker({ onLog }: SymptomTrackerProps) {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      date: new Date(),
      symptom: "Nausea",
      severity: 3,
      notes: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onLog(values);
    toast({ title: "Symptom Logged", description: "Your symptom has been saved." });
    form.reset({
      date: new Date(),
      symptom: "Nausea",
      severity: 3,
      notes: "",
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HeartPulse className="text-primary" />
          Track Symptom
        </CardTitle>
        <CardDescription>Record any symptoms you experience.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
             <FormField
              control={form.control}
              name="symptom"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Symptom</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Nausea, Fatigue" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Controller
              control={form.control}
              name="severity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Severity: {field.value}</FormLabel>
                  <FormControl>
                    <Slider
                      min={1}
                      max={5}
                      step={1}
                      defaultValue={[field.value]}
                      onValueChange={(vals) => field.onChange(vals[0])}
                    />
                  </FormControl>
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
                    <Textarea placeholder="Any additional details..." {...field} />
                  </FormControl>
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
            <Button type="submit" className="w-full">Log Symptom</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
