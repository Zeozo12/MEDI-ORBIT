import React from "react";
import {
  Heart,
  Stethoscope,
  Scissors,
  Baby,
  Activity,
  Dna,
  Brain,
  Baby as ObGyn,
  Camera,
  FlaskConical,
  Thermometer,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { Specialty } from "@/src/types";

interface SpecialtyCardProps {
  specialty: Specialty;
  onClick: (s: Specialty) => void;
}

const specialtyIcons: Record<string, any> = {
  Cardiology: Heart,
  "Internal Medicine": Stethoscope,
  Surgery: Scissors,
  Pediatrics: Baby,
  "Emergency Medicine": Activity,
  Dermatology: Dna,
  Neurology: Brain,
  "Obstetrics & Gynecology": ObGyn,
  Radiology: Camera,
  "ICU / Critical Care": Thermometer,
  "Infectious Diseases": FlaskConical,
  Endocrinology: Zap,
};

export default function SpecialtySelector({
  specialty,
  onClick,
}: SpecialtyCardProps) {
  const Icon = specialtyIcons[specialty] || Stethoscope;

  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onClick(specialty)}
      className="group relative flex flex-col items-center justify-center p-6 bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-primary-blue transition-all duration-300"
    >
      <div className="w-12 h-12 mb-3 rounded-md bg-slate-50 flex items-center justify-center text-primary-blue group-hover:bg-primary-blue group-hover:text-white transition-colors">
        <Icon size={24} />
      </div>
      <span className="text-xs font-bold text-slate-800 text-center tracking-tight group-hover:text-primary-blue transition-colors uppercase">
        {specialty}
      </span>
      <div className="absolute inset-0 rounded-lg border-2 border-transparent group-hover:border-primary-blue/10 pointer-events-none" />
    </motion.button>
  );
}
