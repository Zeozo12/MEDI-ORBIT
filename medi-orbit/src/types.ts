export type Specialty =
  | "Cardiology"
  | "Internal Medicine"
  | "Surgery"
  | "Pediatrics"
  | "Emergency Medicine"
  | "Dermatology"
  | "Neurology"
  | "Obstetrics & Gynecology"
  | "Radiology"
  | "Critical Care"
  | "Infectious Diseases"
  | "Endocrinology"
  | "Oncology"
  | "Pulmonology"
  | "General Practice";

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  specialty: Specialty;
  country: string;
  createdAt: number;
  lastLogin: number;
  aboutYou?: {
    age?: string;
    yearsExperience: string;
    achievements: string;
    story: string;
    interests: string;
    lastUpdated: number;
  };
  verification?: {
    licenseNumber: string;
    hospital: string;
    country: string;
    verified: boolean;
    verificationDate?: number;
  };
}

export interface MedicalUpdate {
  id: string;
  category: "Diseases" | "Drugs" | "Guidelines" | "Research" | "Technology" | "Live Alert";
  title: string;
  summary: string;
  clinicalImportance: string;
  specialties: Specialty[];
  timestamp: number;
  content?: string;
}

export interface Quiz {
  id: string;
  userId: string;
  updateId: string;
  score: number;
  questions: Array<{
    question: string;
    options: string[];
    correctAnswer: string;
    explanation: string;
    userAnswer?: string;
  }>;
  timestamp: number;
}
