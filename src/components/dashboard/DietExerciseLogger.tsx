"use client";

import { useForm } from "react-hook-form";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dumbbell, Salad } from "lucide-react";
import type { DietLog, ExerciseLog } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

const dietSchema = z.object({
  meal: z.string().min(3, "Meal description is required."),
  waterIntake: z.coerce.number().min(0, "Water intake must be positive."),
});

const exerciseSchema = z.object({
  activity: z.string().min(3, "Activity is required."),
  duration: z.coerce.number().min(1, "Duration must be at least 1 minute."),
});

type DietExerciseLoggerProps = {
  onLogDiet: (data: Omit<DietLog, 'id' | 'type' | 'date'>) => void;
  onLogExercise: (data: Omit<ExerciseLog, 'id' | 'type' | 'date'>) => void;
};

export function DietExerciseLogger({ onLogDiet, onLogExercise }: DietExerciseLoggerProps) {
  const { toast } = useToast();

  const dietForm = useForm<z.infer<typeof dietSchema>>({
    resolver: zodResolver(dietSchema),
    defaultValues: { meal: "", waterIntake: 0 },
  });

  const exerciseForm = useForm<z.infer<typeof exerciseSchema>>({
    resolver: zodResolver(exerciseSchema),
    defaultValues: { activity: "", duration: 0 },
  });

  const onDietSubmit = (values: z.infer<typeof dietSchema>) => {
    onLogDiet({ ...values, date: new Date() });
    toast({ title: "Diet Logged", description: "Your meal has been saved." });
    dietForm.reset();
  };

  const onExerciseSubmit = (values: z.infer<typeof exerciseSchema>) => {
    onLogExercise({ ...values, date: new Date() });
    toast({ title: "Exercise Logged", description: "Your activity has been saved." });
    exerciseForm.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Diet & Exercise</CardTitle>
        <CardDescription>Log your meals, water intake, and physical activities.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="diet" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="diet"><Salad className="mr-2" /> Diet</TabsTrigger>
            <TabsTrigger value="exercise"><Dumbbell className="mr-2" /> Exercise</TabsTrigger>
          </TabsList>
          <TabsContent value="diet">
            <Form {...dietForm}>
              <form onSubmit={dietForm.handleSubmit(onDietSubmit)} className="space-y-4 mt-4">
                <FormField
                  control={dietForm.control}
                  name="meal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Meal</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Grilled chicken salad, an apple" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={dietForm.control}
                  name="waterIntake"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Water Intake (ml)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 2000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full">Log Diet</Button>
              </form>
            </Form>
          </TabsContent>
          <TabsContent value="exercise">
            <Form {...exerciseForm}>
              <form onSubmit={exerciseForm.handleSubmit(onExerciseSubmit)} className="space-y-4 mt-4">
                <FormField
                  control={exerciseForm.control}
                  name="activity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Activity</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Brisk walking, Yoga" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={exerciseForm.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration (minutes)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 30" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full">Log Exercise</Button>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
