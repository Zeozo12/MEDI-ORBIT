import React, { useState } from "react";
import { aiService } from "../services/aiService";
import {
  Activity,
  Thermometer,
  UserCog,
  Stethoscope,
  FileText,
  ChevronRight,
} from "lucide-react";
import Markdown from "react-markdown";

export default function ClinicalShadowing() {
  const [department, setDepartment] = useState("");
  const [rounds, setRounds] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<number | null>(null);

  const startRounds = async (dept: string) => {
    setDepartment(dept);
    setIsLoading(true);
    setRounds("");
    setSelectedPatient(null);
    try {
      const prompt = `Start a virtual hospital round in the ${dept}. Generate 3 distinct patient case summaries (as if reading from a chart). For each patient, include:
      - Patient ID/Name, Age, Sex
      - Vitals
      - Labs/Imaging highlights
      - Overnight events
      - Current primary issue
      Present this as a numbered list.`;

      const res = await aiService.generateChatResponse(prompt);
      if (res) setRounds(res);
    } catch (error) {
      console.error(error);
      setRounds("Failed to load hospital rounds.");
    } finally {
      setIsLoading(false);
    }
  };

  const departments = [
    { name: "ICU", icon: Activity, desc: "High acuity, hemodynamics" },
    { name: "ER", icon: Thermometer, desc: "Trauma, acute presentations" },
    { name: "Pediatrics", icon: UserCog, desc: "Neonatal to adolescent" },
    {
      name: "Internal Medicine",
      icon: Stethoscope,
      desc: "Complex multisystem",
    },
    { name: "Surgery", icon: FileText, desc: "Pre/post-op management" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Virtual Hospital Rounds
        </h1>
        <p className="text-slate-500 text-base">
          Select a department to start your shift. You will be presented with a
          census of patients. Review vitals, labs, and overnight events to
          prioritize and manage care.
        </p>
      </div>

      {!department ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
          {departments.map((dept) => {
            const Icon = dept.icon;
            return (
              <button
                key={dept.name}
                onClick={() => startRounds(dept.name)}
                className="p-6 bg-white border border-slate-200 rounded-2xl hover:border-primary-blue hover:shadow-lg transition-all group text-left relative overflow-hidden"
              >
                <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Icon size={100} />
                </div>
                <div className="w-12 h-12 bg-slate-50 text-primary-blue rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  {dept.name}
                </h3>
                <p className="text-sm text-slate-500 mt-1">{dept.desc}</p>
                <div className="mt-4 flex items-center text-primary-blue text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0">
                  Start Shift <ChevronRight size={16} className="ml-1" />
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-4">
            <button
              onClick={() => setDepartment("")}
              className="text-sm font-bold text-slate-500 hover:text-primary-blue mb-4 flex items-center transition-colors"
            >
              &larr; Switch Department
            </button>
            <div className="bg-slate-900 text-white p-6 rounded-xl shadow-sm">
              <h2 className="text-xl font-bold">{department} Shift</h2>
              <p className="text-sm text-slate-400 mt-1">
                Review the patient census and formulate a management plan.
              </p>
              {isLoading && (
                <div className="mt-6 flex items-center gap-3 text-secondary-cyan animate-pulse">
                  <Activity size={20} /> Loading patient data...
                </div>
              )}
            </div>
            {!isLoading && rounds && (
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Your Tasks
                </h3>
                <ul className="text-sm text-slate-600 space-y-2 list-disc pl-4">
                  <li>Read chart summaries.</li>
                  <li>Identify immediate life threats.</li>
                  <li>Formulate differentials.</li>
                  <li>Plan investigations and treatments.</li>
                </ul>
                <p className="text-xs text-slate-400 border-t border-slate-100 pt-4 mt-4">
                  Use the AI Tutor to roleplay management if needed.
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            {rounds && (
              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm prose prose-slate prose-sm max-w-none prose-headings:text-slate-900 prose-strong:text-primary-blue">
                <Markdown>{rounds}</Markdown>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
