"use client";

import { useState } from "react";
import type { MedicationLog, SymptomLog, DietLog, ExerciseLog, ActivityLog } from "@/lib/types";
import {
  mockMedicationLogs,
  mockSymptomLogs,
  mockDietLogs,
  mockExerciseLogs,
} from "@/lib/mock-data";
import { Header } from "./Header";
import { MedicationLogger } from "./MedicationLogger";
import { SymptomTracker } from "./SymptomTracker";
import { DietExerciseLogger } from "./DietExerciseLogger";
import { RecentActivity } from "./RecentActivity";
import { PersonalizedInsights } from "./PersonalizedInsights";
import { ProgressCharts } from "./ProgressCharts";

export default function Dashboard() {
  const [medicationLogs, setMedicationLogs] = useState<MedicationLog[]>(mockMedicationLogs);
  const [symptomLogs, setSymptomLogs] = useState<SymptomLog[]>(mockSymptomLogs);
  const [dietLogs, setDietLogs] = useState<DietLog[]>(mockDietLogs);
  const [exerciseLogs, setExerciseLogs] = useState<ExerciseLog[]>(mockExerciseLogs);

  const allLogs: ActivityLog[] = [...medicationLogs, ...symptomLogs, ...dietLogs, ...exerciseLogs];

  const handleAddMedication = (log: Omit<MedicationLog, "id" | "type">) => {
    setMedicationLogs(prev => [...prev, { ...log, id: `med-${Date.now()}`, type: 'medication' }]);
  };

  const handleAddSymptom = (log: Omit<SymptomLog, "id" | "type">) => {
    setSymptomLogs(prev => [...prev, { ...log, id: `sym-${Date.now()}`, type: 'symptom' }]);
  };

  const handleAddDiet = (log: Omit<DietLog, "id" | "type">) => {
    setDietLogs(prev => [...prev, { ...log, id: `diet-${Date.now()}`, type: 'diet' }]);
  };

  const handleAddExercise = (log: Omit<ExerciseLog, "id" | "type">) => {
    setExerciseLogs(prev => [...prev, { ...log, id: `ex-${Date.now()}`, type: 'exercise' }]);
  };

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:gap-8 lg:grid-cols-3">
          <div className="lg:col-span-3">
            <PersonalizedInsights
              medicationLogs={medicationLogs}
              symptomLogs={symptomLogs}
              dietLogs={dietLogs}
              exerciseLogs={exerciseLogs}
            />
          </div>

          <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
            <ProgressCharts symptomLogs={symptomLogs} />
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
                 <MedicationLogger onLog={handleAddMedication} />
                 <SymptomTracker onLog={handleAddSymptom} />
            </div>
             <DietExerciseLogger onLogDiet={handleAddDiet} onLogExercise={handleAddExercise} />
          </div>

          <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-1">
             <RecentActivity logs={allLogs} />
          </div>
        </div>
      </main>
    </div>
  );
}
