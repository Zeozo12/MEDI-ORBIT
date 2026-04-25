import React, { useState, useEffect, useRef } from "react";
import { aiService } from "../services/aiService";
import { PenTool, ArrowRight, Activity } from "lucide-react";
import mermaid from "mermaid";

export default function MedicalWhiteboard() {
  const [query, setQuery] = useState("");
  const [mermaidCode, setMermaidCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const mermaidRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: "base",
      themeVariables: {
        primaryColor: "#eef2ff",
        primaryTextColor: "#1e293b",
        primaryBorderColor: "#6366f1",
        lineColor: "#94a3b8",
        secondaryColor: "#ecfeff",
        tertiaryColor: "#f8fafc",
      },
    });
  }, []);

  useEffect(() => {
    if (mermaidCode && mermaidRef.current) {
      mermaidRef.current.innerHTML = "";
      mermaid
        .render("mermaid-chart", mermaidCode)
        .then((result) => {
          if (mermaidRef.current) {
            mermaidRef.current.innerHTML = result.svg;
          }
        })
        .catch((err) => {
          console.error(err);
          if (mermaidRef.current) {
            mermaidRef.current.innerHTML =
              '<p class="text-red-500">Failed to render diagram. Try a simpler prompt.</p>';
          }
        });
    }
  }, [mermaidCode]);

  const generateDiagram = async () => {
    if (!query.trim() || isLoading) return;
    setIsLoading(true);
    setMermaidCode("");
    try {
      const prompt = `Create a clinical flowchart or algorithm for: "${query}". 
      Respond ONLY with valid Mermaid.js graph TD code. 
      Do not include any markdown formatting like \`\`\`mermaid or \`\`\`. Start directly with 'graph TD' or 'flowchart TD'.
      Keep nodes concise. Use distinct shapes if needed but prioritize clean clinical pathway logic.`;

      const res = await aiService.generateChatResponse(prompt);
      if (res) {
        // Strip markdown if AI accidentally includes it
        let code = res.trim();
        if (code.startsWith("```mermaid"))
          code = code.replace("```mermaid", "");
        if (code.startsWith("```")) code = code.replace("```", "");
        if (code.endsWith("```")) code = code.replace(/```$/, "");
        setMermaidCode(code.trim());
      }
    } catch (error) {
      console.error(error);
      setMermaidCode("");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-8 h-[calc(100vh-64px)] flex flex-col">
      <div className="flex items-center gap-4 border-b border-slate-200 justify-between shrink-0 mb-4 pb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
            <PenTool size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              AI Medical Whiteboard
            </h1>
            <p className="text-slate-500 mt-1 pb-2">
              Auto-generated clinical diagrams, algorithms, and pathways.
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-4 shrink-0">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && generateDiagram()}
          placeholder='e.g. "Draw the asthma management pathway" or "Sepsis algorithm"'
          className="flex-1 px-4 py-4 bg-white border border-slate-200 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-base"
        />
        <button
          onClick={generateDiagram}
          disabled={isLoading || !query.trim()}
          className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-sm hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center gap-2 whitespace-nowrap"
        >
          {isLoading ? "Drawing..." : "Draw Diagram"} <ArrowRight size={18} />
        </button>
      </div>

      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col items-center justify-center relative min-h-[400px]">
        {isLoading && (
          <div className="absolute inset-0 bg-white/80 z-10 flex flex-col items-center justify-center text-indigo-600">
            <Activity className="animate-spin mb-4" size={32} />
            <p className="font-bold animate-pulse">
              Generating clinical pathway...
            </p>
          </div>
        )}

        {!mermaidCode && !isLoading && (
          <div className="text-center max-w-md px-6">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <PenTool size={32} className="text-slate-300" />
            </div>
            <h3 className="text-lg font-bold text-slate-700 mb-2">
              Blank Canvas
            </h3>
            <p className="text-slate-500 text-sm">
              Ask the AI to draw any diagnostic flowchart, treatment algorithm,
              or pathophysiological mechanism.
            </p>
          </div>
        )}

        {mermaidCode && (
          <div className="w-full h-full overflow-auto p-8 flex items-center justify-center bg-slate-50/50">
            <div
              ref={mermaidRef}
              className="mermaid flex justify-center !w-full max-w-[1200px]"
            />
          </div>
        )}
      </div>
    </div>
  );
}
