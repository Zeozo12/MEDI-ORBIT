import React, { useState } from "react";
import { aiService } from "../services/aiService";
import { Zap, ArrowRight, BookOpen, AlertCircle } from "lucide-react";
import Markdown from "react-markdown";

export default function GuidelineDelta() {
  const [topic, setTopic] = useState("");
  const [delta, setDelta] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const analyzeDelta = async () => {
    if (!topic.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const prompt = `Act as an expert clinical guideline analyzer. Provide the latest changes for "${topic}" guidelines compared to the previous version.
      Format your response with the following headers:
      - **What Changed**: Summary of main differences.
      - **What Was Removed**: Outdated practices.
      - **What Was Added**: New recommendations.
      - **What Is Controversial**: Debates in the practice.
      - **New Evidence**: Trials supporting these changes.
      Be concise, clinical, and highlight actionable takeaways.`;

      const res = await aiService.generateChatResponse(prompt);
      if (res) setDelta(res);
    } catch (error) {
      console.error(error);
      setDelta("Error retrieving guideline delta.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-8">
      <div className="flex items-center gap-4 border-b border-slate-200 pb-6">
        <div className="w-12 h-12 bg-blue-50 text-primary-blue rounded-xl flex items-center justify-center">
          <Zap size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Guideline Delta Engine
          </h1>
          <p className="text-slate-500 mt-1">
            What changed since the last major update? Skip the 200-page docs.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <BookOpen
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={20}
            />
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && analyzeDelta()}
              placeholder="e.g. Heart Failure AHA/ACC, Asthma GINA, Sepsis SSC..."
              className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-primary-blue focus:border-primary-blue outline-none transition-all text-base"
            />
          </div>
          <button
            onClick={analyzeDelta}
            disabled={isLoading || !topic.trim()}
            className="px-8 py-4 bg-primary-blue text-white font-bold rounded-xl shadow-sm hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isLoading ? "Analyzing..." : "Analyze Delta"}{" "}
            <ArrowRight size={18} />
          </button>
        </div>

        {delta && (
          <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-blue/5 rounded-bl-full -z-0" />
            <div
              className="prose prose-slate prose-sm max-w-none relative z-10 
              prose-headings:text-slate-900 prose-headings:font-bold prose-h3:text-primary-blue prose-h3:uppercase prose-h3:text-[11px] prose-h3:tracking-wider prose-h3:mt-8 first:prose-h3:mt-0
              prose-strong:text-slate-800 prose-li:text-slate-600"
            >
              <Markdown>{delta}</Markdown>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-3 text-sm text-slate-500">
              <AlertCircle size={16} className="text-secondary-cyan" />
              <p>
                Always verify changes with the official full texts before
                applying to clinical practice.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
