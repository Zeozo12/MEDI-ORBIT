import React, { useState } from "react";
import { aiService } from "../services/aiService";
import {
  Send,
  Activity,
  User,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
import Markdown from "react-markdown";

export default function MistakeDetector() {
  const [caseDescription, setCaseDescription] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const analyzeMistake = async () => {
    if (!caseDescription.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const prompt = `Analyze this clinical case to find where I made a mistake: "${caseDescription}". 
      Respond using the following structure:
      1. **Missed Red Flags**: Detail what was overlooked.
      2. **Wrong Differentials/Priors**: Analyze diagnostic errors.
      3. **Wrong Investigations/Management**: Analyze wrong tests or treatments.
      4. **How to Avoid This**: Actionable advice.
      5. **Next Time**: A concrete plan for a similar presentation.
      Be constructive and highly clinical.`;

      const res = await aiService.generateChatResponse(prompt);
      if (res) {
        setAnalysis(res);
      }
    } catch (error) {
      console.error(error);
      setAnalysis("Error analyzing case. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
          <AlertTriangle className="text-red-500" /> AI Clinical Mistake
          Detector
        </h1>
        <p className="text-slate-500 mt-2">
          Describe a case where you feel you made an error. The AI will analyze
          missed red flags, wrong differentials, and provide actionable lessons.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50">
          <label className="block text-sm font-bold text-slate-700 mb-2">
            What happened? (Anonymized details)
          </label>
          <textarea
            value={caseDescription}
            onChange={(e) => setCaseDescription(e.target.value)}
            placeholder="e.g. 45y male presented with chest pain. I thought it was GERD and gave PPI, but he returned 2 days later with NSTEMI..."
            className="w-full h-32 p-4 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-blue focus:border-primary-blue transition-all resize-none text-sm leading-relaxed outline-none"
          />
          <div className="mt-4 flex justify-end">
            <button
              onClick={analyzeMistake}
              disabled={isLoading || !caseDescription.trim()}
              className="bg-primary-blue text-white px-6 py-2.5 rounded-lg text-sm font-bold shadow-sm hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isLoading ? "Analyzing..." : "Analyze Mistake"}{" "}
              <Send size={16} />
            </button>
          </div>
        </div>

        {analysis && (
          <div className="p-8 bg-white">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-6 flex items-center gap-2">
              <Activity className="text-primary-blue" size={18} /> Analysis &
              Lessons
            </h3>
            <div className="prose prose-slate prose-sm max-w-none prose-headings:text-slate-800 prose-a:text-primary-blue">
              <Markdown>{analysis}</Markdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
