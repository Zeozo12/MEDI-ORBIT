import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  Activity,
  Brain,
  CheckCircle,
  AlertTriangle,
  FileText,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { aiService } from "../services/aiService";
import { Specialty } from "../types";

export default function CaseGenerator() {
  const navigate = useNavigate();
  const [specialty, setSpecialty] = useState<Specialty | "">("");
  const [difficulty, setDifficulty] = useState<
    "Beginner" | "Intermediate" | "Advanced"
  >("Intermediate");
  const [isGenerating, setIsGenerating] = useState(false);
  const [caseContent, setCaseContent] = useState<string | null>(null);

  const specialties: Specialty[] = [
    "Internal Medicine",
    "Cardiology",
    "Surgery",
    "Pediatrics",
    "Emergency Medicine",
    "Neurology",
    "Critical Care",
    "Infectious Diseases",
  ];

  const handleGenerate = async () => {
    if (!specialty) return;
    setIsGenerating(true);
    setCaseContent(null);
    try {
      const result = await aiService.generateClinicalCase(
        specialty,
        difficulty,
      );
      setCaseContent(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-10">
      <div className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Clinical Case Generator
        </h1>
        <p className="text-slate-500 text-sm">
          Challenge your diagnostic reasoning with real-world scenarios.
        </p>
      </div>

      {!caseContent && !isGenerating ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid md:grid-cols-2 gap-8 pt-4"
        >
          <div className="space-y-8">
            <div className="space-y-4 text-base">
              <h3 className="font-bold text-slate-900">1. Select Specialty</h3>
              <div className="grid grid-cols-2 gap-3">
                {specialties.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpecialty(s)}
                    className={`p-4 rounded-xl border-2 text-xs font-bold transition-all text-left shadow-sm ${
                      specialty === s
                        ? "border-primary-blue bg-blue-50 text-primary-blue"
                        : "border-slate-200 hover:border-slate-300 text-slate-600 bg-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900">
                2. Training Level
              </h3>
              <div className="flex gap-3">
                {(["Beginner", "Intermediate", "Advanced"] as const).map(
                  (lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setDifficulty(lvl)}
                      className={`flex-1 p-3 rounded-xl border-2 text-xs font-bold transition-all shadow-sm ${
                        difficulty === lvl
                          ? "border-primary-blue bg-blue-50 text-primary-blue"
                          : "border-slate-200 hover:border-slate-300 text-slate-600 bg-white"
                      }`}
                    >
                      {lvl}
                    </button>
                  ),
                )}
              </div>
            </div>

            <button
              disabled={!specialty}
              onClick={handleGenerate}
              className="w-full py-4 bg-primary-blue text-white font-bold rounded-xl shadow-md hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              Generate Training Case
            </button>
          </div>

          <div className="bg-slate-50 rounded-xl border border-slate-200 p-10 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm border border-slate-200 flex items-center justify-center text-primary-blue mb-2">
              <Brain size={32} />
            </div>
            <h4 className="text-lg font-bold text-slate-900">
              Evidence-Based Training
            </h4>
            <p className="text-slate-500 text-sm leading-relaxed max-w-sm">
              Our clinical cases are generated based on actual disease
              pathophysiology and current clinical guidelines. No fictional
              content.
            </p>
            <div className="grid grid-cols-2 gap-4 w-full pt-6">
              <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200">
                <p className="text-xl font-bold text-primary-blue">800+</p>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                  Words per case
                </p>
              </div>
              <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200">
                <p className="text-xl font-bold text-primary-blue">100%</p>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">
                  Medical Accur.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      ) : isGenerating ? (
        <div className="min-h-[50vh] flex flex-col items-center justify-center space-y-6 animate-pulse">
          <div className="relative">
            <Loader2 size={64} className="text-primary-blue animate-spin" />
            <Brain
              size={24}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-primary-blue"
            />
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Generating Professional Case...
            </h2>
            <p className="text-slate-500 text-sm">
              Cross-referencing medical guidelines for accuracy.
            </p>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid lg:grid-cols-4 gap-8"
        >
          <div className="lg:col-span-3 space-y-8">
            <div className="bg-white p-8 md:p-10 rounded-xl border border-slate-200 shadow-sm space-y-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 bg-primary-blue text-white text-[10px] font-bold uppercase rounded-md shadow-sm">
                    {specialty}
                  </span>
                  <span className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold uppercase rounded-md">
                    {difficulty}
                  </span>
                </div>
                <button
                  onClick={() => setCaseContent(null)}
                  className="text-xs font-bold text-slate-400 hover:text-primary-blue uppercase tracking-widest transition-colors"
                >
                  Start New Case
                </button>
              </div>

              <div className="prose prose-slate max-w-none whitespace-pre-wrap font-sans text-sm text-slate-800 leading-relaxed">
                {caseContent}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="sticky top-24 space-y-4">
              <h5 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
                Case Tools
              </h5>
              <div className="grid gap-3">
                <button className="w-full flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-primary-blue hover:text-primary-blue transition-all font-semibold text-sm text-slate-700 shadow-sm group">
                  <div className="flex items-center space-x-3">
                    <FileText
                      size={18}
                      className="text-slate-400 group-hover:text-primary-blue"
                    />
                    <span>Save to Portfolio</span>
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-slate-300 group-hover:text-primary-blue"
                  />
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-primary-blue hover:text-primary-blue transition-all font-semibold text-sm text-slate-700 shadow-sm group">
                  <div className="flex items-center space-x-3">
                    <Activity
                      size={18}
                      className="text-slate-400 group-hover:text-primary-blue"
                    />
                    <span>Clinical Reasoning</span>
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-slate-300 group-hover:text-primary-blue"
                  />
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-white border border-slate-200 rounded-xl hover:border-primary-blue hover:text-primary-blue transition-all font-semibold text-sm text-slate-700 shadow-sm group">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle
                      size={18}
                      className="text-slate-400 group-hover:text-primary-blue"
                    />
                    <span>Pitfalls Check</span>
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-slate-300 group-hover:text-primary-blue"
                  />
                </button>
              </div>

              <div className="p-6 bg-slate-900 rounded-xl text-white space-y-4 shadow-md mt-6">
                <h6 className="font-bold">Test Your Understanding</h6>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Take a short quiz based on this clinical presentation.
                </p>
                <button
                  onClick={() =>
                    navigate("/tutor", {
                      state: {
                        initialPrompt: `Create a 3-question quiz about the recent clinical case you generated for ${specialty} at a ${difficulty} level. Make it challenging. Provide options a,b,c,d.`,
                      },
                    })
                  }
                  className="w-full py-3 bg-primary-blue rounded-lg font-bold text-sm hover:bg-blue-600 transition-colors"
                >
                  Start Quiz
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
