"use server";

import { generatePersonalizedInsights } from "@/ai/flows/generate-personalized-insights";
import type { MedicationLog, SymptomLog, DietLog, ExerciseLog } from "./types";

function formatLogs(logs: any[], logName: string): string {
  if (logs.length === 0) {
    return `No ${logName} logged.`;
  }
  return logs.map(log => JSON.stringify(log)).join('\n');
}

export async function getPersonalizedInsightsAction(
  medicationLogs: MedicationLog[],
  symptomLogs: SymptomLog[],
  dietLogs: DietLog[],
  exerciseLogs: ExerciseLog[]
): Promise<{ insights: string } | { error: string }> {
  try {
    const input = {
      medicationLogs: formatLogs(medicationLogs, "medication"),
      symptomLogs: formatLogs(symptomLogs, "symptoms"),
      dietLogs: formatLogs(dietLogs, "diet"),
      exerciseLogs: formatLogs(exerciseLogs, "exercise"),
    };

    const result = await generatePersonalizedInsights(input);
    return { insights: result.insights };
  } catch (error) {
    console.error("Error generating personalized insights:", error);
    return { error: "Failed to generate insights. Please try again later." };
  }
}
