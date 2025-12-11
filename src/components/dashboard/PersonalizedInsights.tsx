"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bot, Sparkles } from "lucide-react";
import { getPersonalizedInsightsAction } from "@/lib/actions";
import type { MedicationLog, SymptomLog, DietLog, ExerciseLog } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type PersonalizedInsightsProps = {
  medicationLogs: MedicationLog[];
  symptomLogs: SymptomLog[];
  dietLogs: DietLog[];
  exerciseLogs: ExerciseLog[];
};

export function PersonalizedInsights({
  medicationLogs,
  symptomLogs,
  dietLogs,
  exerciseLogs,
}: PersonalizedInsightsProps) {
  const [isPending, startTransition] = useTransition();
  const [insights, setInsights] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerateInsights = () => {
    startTransition(async () => {
      setError(null);
      setInsights(null);
      const result = await getPersonalizedInsightsAction(
        medicationLogs,
        symptomLogs,
        dietLogs,
        exerciseLogs
      );
      if ("error" in result) {
        setError(result.error);
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
      } else {
        setInsights(result.insights);
      }
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="space-y-1.5">
          <CardTitle className="flex items-center gap-2">
            <Bot className="text-primary" />
            Personalized Insights
          </CardTitle>
          <CardDescription>
            Use AI to analyze your logs and discover trends.
          </CardDescription>
        </div>
        <Button onClick={handleGenerateInsights} disabled={isPending}>
          <Sparkles className="mr-2 h-4 w-4" />
          {isPending ? "Generating..." : "Generate Insights"}
        </Button>
      </CardHeader>
      <CardContent>
        {isPending && (
          <div className="space-y-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        )}
        {error && (
            <Alert variant="destructive">
              <AlertTitle>Generation Failed</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        {insights && (
          <div className="prose prose-sm max-w-none text-foreground">
             <p>{insights}</p>
          </div>
        )}
        {!isPending && !insights && !error && (
          <div className="text-center text-muted-foreground py-8">
            <p>Click "Generate Insights" to see your personalized analysis.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
