import type { MedicationLog, SymptomLog, DietLog, ExerciseLog } from './types';

const today = new Date();
const yesterday = new Date(new Date().setDate(today.getDate() - 1));
const twoDaysAgo = new Date(new Date().setDate(today.getDate() - 2));
const threeDaysAgo = new Date(new Date().setDate(today.getDate() - 3));
const fourDaysAgo = new Date(new Date().setDate(today.getDate() - 4));

export const mockMedicationLogs: MedicationLog[] = [
  { id: 'med1', type: 'medication', date: fourDaysAgo, medication: 'GLP-1 Agonist', dosage: '0.25 mg' },
];

export const mockSymptomLogs: SymptomLog[] = [
  { id: 'sym1', type: 'symptom', date: fourDaysAgo, symptom: 'Nausea', severity: 3, notes: 'Felt it in the morning.' },
  { id: 'sym2', type: 'symptom', date: threeDaysAgo, symptom: 'Nausea', severity: 2, notes: 'Less intense today.' },
  { id: 'sym3', type: 'symptom', date: twoDaysAgo, symptom: 'Fatigue', severity: 4, notes: 'Very tired in the afternoon.' },
  { id: 'sym4', type: 'symptom', date: yesterday, symptom: 'Nausea', severity: 1, notes: 'Almost gone.' },
];

export const mockDietLogs: DietLog[] = [
  { id: 'diet1', type: 'diet', date: threeDaysAgo, meal: 'Salad with chicken', waterIntake: 2000 },
  { id: 'diet2', type: 'diet', date: twoDaysAgo, meal: 'Oatmeal and berries', waterIntake: 2500 },
  { id: 'diet3', type: 'diet', date: yesterday, meal: 'Fish and vegetables', waterIntake: 2200 },
];

export const mockExerciseLogs: ExerciseLog[] = [
  { id: 'ex1', type: 'exercise', date: threeDaysAgo, activity: 'Walking', duration: 30 },
  { id: 'ex2', type: 'exercise', date: yesterday, activity: 'Yoga', duration: 45 },
];
