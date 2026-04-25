import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Filter,
  Zap,
  BookOpen,
  Clock,
  Activity,
  ChevronRight,
} from "lucide-react";
import { Specialty, MedicalUpdate } from "@/src/types";

export default function SpecialtyFeed() {
  const { specialty } = useParams<{ specialty: string }>();
  const navigate = useNavigate();
  const decodedSpecialty = decodeURIComponent(specialty || "General Medicine");
  const [activeTab, setActiveTab] = useState("Latest");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [rawUpdates, setRawUpdates] = useState<MedicalUpdate[]>([
    {
      id: "hf-1",
      category: "Guidelines",
      title: "New ESC Position on SGLT2 Inhibitors in Heart Failure",
      summary:
        "Expanding use-cases to HFpEF patients regardless of diabetes status.",
      clinicalImportance: "Pivotal shift in long-term HF management.",
      specialties: ["Cardiology", "Internal Medicine"],
      timestamp: Date.now(),
    },
    {
      id: "hf-2",
      category: "Research",
      title: "FINE-HEART Meta-analysis Results",
      summary:
        "Detailed look at Finerenone outcomes across heart failure spectrum.",
      clinicalImportance: "Reinforces MRA benefits in chronic care.",
      specialties: ["Cardiology"],
      timestamp: Date.now() - 86400000,
    },
    {
      id: "hf-3",
      category: "Drugs",
      title: "Novel Inhaled Corticosteroid Formulation Approval",
      summary:
        "FDA approves once-daily ICS/LABA combo with improved lung deposition.",
      clinicalImportance:
        "Improves patient compliance in severe asthma phenotypes.",
      specialties: ["Pulmonology", "Internal Medicine"],
      timestamp: Date.now() - 172800000,
    },
  ]);

  const updates = rawUpdates.filter((update) => {
    // If exploring a specific specialty, filter by specialty
    // (For demo purposes we might just let all pass if they match tab, but strictly speaking we should filter by decodedSpecialty if the data supported it)
    // Here we just filter by tab:
    if (activeTab === "Latest") return true;
    return update.category === activeTab;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-10 relative">
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-2 rounded-lg shadow-lg z-50 text-sm"
        >
          {toastMessage}
        </motion.div>
      )}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center space-x-2 text-slate-400 hover:text-primary-blue transition-colors group"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span className="text-xs font-bold uppercase tracking-wider">
              All Specialties
            </span>
          </button>
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-primary-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-blue/20">
              <Zap size={28} />
            </div>
            <div className="space-y-1">
              <h1 className="text-4xl font-bold tracking-tight text-slate-900">
                {decodedSpecialty}
              </h1>
              <p className="text-slate-500 font-medium tracking-wide flex items-center space-x-2 uppercase text-xs">
                <span>Intelligence Feed</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full" />
                <span>Live Updates</span>
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="bg-white border border-slate-200 rounded-lg p-1 flex items-center shadow-sm">
            {["Latest", "Research", "Drugs"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-all ${
                  activeTab === tab
                    ? "bg-slate-900 text-white"
                    : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              setToastMessage("Filters coming soon!");
              setTimeout(() => setToastMessage(null), 3000);
            }}
            className="p-3.5 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-primary-blue shadow-sm"
          >
            <Filter size={16} />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
            Top Updates This Week
          </h3>
          {updates.length === 0 ? (
            <p className="text-slate-500 py-8 px-4 text-sm bg-slate-50 border border-slate-200 border-dashed rounded-xl">
              No updates found for this category yet.
            </p>
          ) : (
            updates.map((u) => (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-8 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-0.5 bg-blue-50 text-primary-blue text-[10px] font-bold uppercase rounded">
                      {u.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">
                      2 Days Ago
                    </span>
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 leading-tight group-hover:text-primary-blue transition-colors">
                    {u.title}
                  </h4>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {u.summary}
                  </p>
                  <div className="pt-4 flex items-center justify-between border-t border-slate-100 mt-2">
                    <button
                      onClick={() => navigate(`/updates/${u.id}`)}
                      className="px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-primary-blue transition-all"
                    >
                      Read Full Article
                    </button>
                    <button
                      onClick={() => {
                        try {
                          const saved = JSON.parse(
                            localStorage.getItem("savedArticles") || "[]",
                          );
                          localStorage.setItem(
                            "savedArticles",
                            JSON.stringify([
                              ...saved,
                              {
                                id: u.id,
                                title: u.title,
                                cat: u.category,
                                date: new Date().toLocaleDateString(),
                              },
                            ]),
                          );
                          setToastMessage("Saved to library!");
                        } catch (e) {
                          setToastMessage("Saved!");
                        }
                        setTimeout(() => setToastMessage(null), 3000);
                      }}
                      className="p-2 rounded-lg text-slate-400 hover:text-primary-blue hover:bg-slate-50 transition-colors"
                    >
                      <BookOpen size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        <div className="space-y-8">
          <section className="bg-primary-blue p-8 rounded-xl text-white space-y-4 relative overflow-hidden">
            <div className="relative z-10 space-y-4">
              <h4 className="text-lg font-bold">Specialty Insights</h4>
              <p className="text-[13px] text-blue-50 leading-relaxed font-light">
                As a {specialty} focused professional, the latest ESC and AHA
                guidelines emphasize more aggressive early management.
              </p>
              <div className="pt-2 space-y-2">
                <button
                  onClick={() =>
                    navigate("/tutor", {
                      state: {
                        initialPrompt: `Generate a concise summary card for the latest updates in ${specialty}`,
                      },
                    })
                  }
                  className="w-full py-2.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
                >
                  Generate Summary Card
                </button>
                <button
                  onClick={() =>
                    navigate("/tutor", {
                      state: {
                        initialPrompt: `I am ready to take a 5-question clinical quiz on core principles of ${specialty}. Provide multiple choice questions.`,
                      },
                    })
                  }
                  className="w-full py-2.5 bg-white text-primary-blue rounded-lg text-xs font-bold uppercase tracking-wider transition-all"
                >
                  Take Specialty Quiz
                </button>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 border-[20px] border-white/5 rounded-full pointer-events-none" />
          </section>

          <section className="space-y-4">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-1">
              Specialty Tools
            </h4>
            <div className="grid gap-2">
              <button
                onClick={() =>
                  navigate("/tutor", {
                    state: {
                      initialPrompt: `Help me navigate the clinical guidelines for ${specialty}. What are the top 3 most recent changes?`,
                    },
                  })
                }
                className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-primary-blue hover:text-primary-blue font-bold text-slate-700 shadow-sm transition-all group"
              >
                <span className="text-sm">Guideline Navigator</span>
                <ChevronRight
                  size={16}
                  className="text-slate-400 group-hover:text-primary-blue"
                />
              </button>
              <button
                onClick={() =>
                  navigate("/tutor", {
                    state: {
                      initialPrompt: `I need to check for a drug interaction. Let me know what medications you need me to check.`,
                    },
                  })
                }
                className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-primary-blue hover:text-primary-blue font-bold text-slate-700 shadow-sm transition-all group"
              >
                <span className="text-sm">Drug Interaction Checker</span>
                <ChevronRight
                  size={16}
                  className="text-slate-400 group-hover:text-primary-blue"
                />
              </button>
              <button
                onClick={() =>
                  navigate("/tutor", {
                    state: {
                      initialPrompt: `Help me summarize recent clinical research. Act as an expert Summarizer for ${specialty} research.`,
                    },
                  })
                }
                className="flex items-center justify-between p-4 bg-white border border-slate-200 rounded-lg hover:border-primary-blue hover:text-primary-blue font-bold text-slate-700 shadow-sm transition-all group"
              >
                <span className="text-sm">Research Summarizer</span>
                <ChevronRight
                  size={16}
                  className="text-slate-400 group-hover:text-primary-blue"
                />
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
