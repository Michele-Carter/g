import { Timestamp } from "firebase/firestore";

export type WeightLog = {
  id: string;
  date: Timestamp;
  weight: number;
};

export type ProteinLog = {
  id?: string;
  date: Timestamp;
  protein: number;
};

export type CalorieLog = {
  id?: string;
  date: Timestamp;
  calories: number;
};

export type MeasurementLog = {
  id?: string;
  date: Timestamp;
  chest: number;
  waist: number;
  hips: number;
  leftThigh: number;
  rightThigh: number;
  leftUpperArm: number;
  rightUpperArm: number;
  leftCalf: number;
  rightCalf: number;
};

export type PhotoLog = {
  id?: string;
  date: Timestamp;
  photoUrl: string;
  notes?: string;
};

export type ShotLog = {
  id: string;
  date: Timestamp;
  dose: number;
};

export type WaterLog = {
  id: string;
  date: Timestamp;
  volume: number; // in ml
};

export type ActivityLog = {
  id: string;
  type: 'weight' | 'protein' | 'calories' | 'measurements' | 'photos';
  date: Date;
  details: string;
};
