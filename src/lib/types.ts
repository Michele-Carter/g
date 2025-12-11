export type MedicationLog = {
  id: string;
  type: 'medication';
  date: Date;
  medication: string;
  dosage: string;
};

export type SymptomLog = {
  id: string;
  type: 'symptom';
  date: Date;
  symptom: string;
  severity: number;
  notes: string;
};

export type DietLog = {
  id: string;
  type: 'diet';
  date: Date;
  meal: string;
  waterIntake: number; // in ml
};

export type ExerciseLog = {
  id: string;
  type: 'exercise';
  date: Date;
  activity: string;
  duration: number; // in minutes
};

export type ActivityLog = MedicationLog | SymptomLog | DietLog | ExerciseLog;
