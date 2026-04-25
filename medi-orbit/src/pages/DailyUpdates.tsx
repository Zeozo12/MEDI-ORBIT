import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Save,
  Bell,
  BellOff,
  ArrowLeft,
  CheckCircle,
  Zap,
} from "lucide-react";
import { MedicalUpdate } from "@/src/types";

export default function DailyUpdates() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [savedItems, setSavedItems] = useState<any[]>([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("savedArticles") || "[]");
    setSavedItems(items);
  }, []);

  const handleSave = (update: MedicalUpdate) => {
    const isSaved = savedItems.some((item) => item.id === update.id);
    if (!isSaved) {
      const newSaved = [
        {
          id: update.id,
          title: update.title,
          cat: update.category,
          date: "Just now",
        },
        ...savedItems,
      ];
      setSavedItems(newSaved);
      localStorage.setItem("savedArticles", JSON.stringify(newSaved));
    }
  };

  const isArticleSaved = (id: string) =>
    savedItems.some((item) => item.id === id);

  const [rawUpdates, setRawUpdates] = useState<MedicalUpdate[]>([
    {
      id: "1",
      category: "Guidelines",
      title: "ESC 2024 Guidelines on Chronic Coronary Syndromes",
      summary:
        "A major update in the management of stable CAD patients, emphasizing non-invasive imaging and new pharmacological paths.",
      clinicalImportance:
        "High impact on daily outpatient cardiology practice.",
      specialties: ["Cardiology", "Internal Medicine"],
      timestamp: Date.now() - 3600000 * 4,
    },
    {
      id: "2",
      category: "Research",
      title: "SELECT Trial: Semaglutide Outcomes in Cardiovascular Disease",
      summary:
        "Significant reduction in MACE observed in non-diabetic overweight patients with CVD.",
      clinicalImportance:
        "Changes the paradigm of obesity management in cardiovascular risk reduction.",
      specialties: ["Endocrinology", "Cardiology", "Internal Medicine"],
      timestamp: Date.now() - 3600000 * 8,
    },
    {
      id: "3",
      category: "Drugs",
      title: "FDA Approval of New Targeted Therapy for HER2-Low Breast Cancer",
      summary:
        "Expanding the indications for antibody-drug conjugates in metastatic settings.",
      clinicalImportance:
        "New standard of care for a significant subset of breast cancer patients.",
      specialties: ["Internal Medicine", "Oncology", "Radiology"],
      timestamp: Date.now() - 3600000 * 12,
    },
    {
      id: "4",
      category: "Technology",
      title: "AI-Powered Diagnostic Imaging Tools Secure Path",
      summary:
        "New algorithm improves early detection of lung nodules on low-dose CT scans with a 30% reduction in false positives.",
      clinicalImportance:
        "Significant efficiency gains for radiologists and early detection programs.",
      specialties: ["Radiology", "Pulmonology"],
      timestamp: Date.now() - 3600000 * 24,
    },
    {
      id: "5",
      category: "Diseases",
      title: "Management of Long COVID: Updated Protocols",
      summary:
        "Comprehensive symptom management approach including graded exercise therapy adjustments and autonomic dysfunction care.",
      clinicalImportance:
        "Provides structured framework for complex, multi-system patient complaints.",
      specialties: ["Internal Medicine", "Neurology", "Cardiology"],
      timestamp: Date.now() - 3600000 * 48,
    },
    {
      id: "6",
      category: "Drugs",
      title: "Novel Oral Anticoagulant Reverses Safety Concerns in CKD",
      summary:
        "Phase III trials show non-inferiority and improved safety profile for patients with severe chronic kidney disease.",
      clinicalImportance:
        "Provides a safer alternative for a highly vulnerable patient population.",
      specialties: ["Internal Medicine", "Cardiology"],
      timestamp: Date.now() - 3600000 * 72,
    },
    {
      id: "7",
      category: "Guidelines",
      title: "AAP Revises Recommendations on Infant Sleep Safety",
      summary:
        "New evidence emphasizes the danger of inclined sleepers and provides clearer guidelines on co-sleeping risks.",
      clinicalImportance:
        "Critical update for pediatricians advising new parents.",
      specialties: ["Pediatrics"],
      timestamp: Date.now() - 3600000 * 96,
    },
    {
      id: "8",
      category: "Research",
      title:
        "Microbiome Diversification Linked to Improved Autoimmune Outcomes",
      summary:
        "Large-scale cohort study correlates specific dietary interventions with measurable improvements in lupus presentation.",
      clinicalImportance:
        "Highlights the role of nutrition in managing systemic autoimmune diseases.",
      specialties: ["Internal Medicine", "Infectious Diseases"],
      timestamp: Date.now() - 3600000 * 120,
    },
  ]);

  useEffect(() => {
    // Simulate real-time updates arriving every 15 seconds for demo purposes
    const interval = setInterval(() => {
      setRawUpdates((prev) => {
        // Prevent adding too many in demo
        if (prev.length > 8) return prev;

        const newUpdate: MedicalUpdate = {
          id: `rt-${Date.now()}`,
          category: "Live Alert",
          title: "New FDA Pharmacovigilance Alert Issued",
          summary:
            "An urgent safety communication regarding widespread interactions with a commonly prescribed statin class.",
          clinicalImportance:
            "Requires immediate chart review for high-risk patients.",
          specialties: ["General Practice", "Cardiology"],
          timestamp: Date.now(),
        };
        return [newUpdate, ...prev];
      });
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const updates = rawUpdates.filter((update) => {
    const matchesSearch =
      update.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      update.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === "All" || update.category === activeTab;
    return matchesSearch && matchesTab;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-slate-400 hover:text-primary-blue transition-colors"
          >
            <ArrowLeft size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">
              Back
            </span>
          </button>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Daily Updates
          </h1>
          <p className="text-slate-500 text-sm">
            Evidence-based medical intelligence delivered daily.
          </p>
        </div>

        <div className="flex flex-col items-end gap-3 w-full md:w-auto">
          <button
            onClick={() => navigate("/portfolio")}
            className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-bold shadow-sm hover:bg-slate-800 transition-colors whitespace-nowrap"
          >
            <Zap size={16} />
            Generate Weekly Report
          </button>
          <div className="relative w-full md:w-96 flex items-center">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Search diseases, drugs, trials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && searchQuery.trim()) {
                  navigate(`/updates/custom-${Date.now()}`, {
                    state: {
                      title: searchQuery,
                      summary: `Custom search for: ${searchQuery}`,
                      category: "Search Result",
                    },
                  });
                }
              }}
              className="w-full pl-12 pr-24 py-3 bg-white border border-slate-200 rounded-lg shadow-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none transition-all text-sm"
            />
            <button
              onClick={() => {
                if (searchQuery.trim()) {
                  navigate(`/updates/custom-${Date.now()}`, {
                    state: {
                      title: searchQuery,
                      summary: `Custom search for: ${searchQuery}`,
                      category: "Search Result",
                    },
                  });
                }
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-primary-blue text-white rounded-md text-xs font-bold hover:bg-blue-700 transition-colors"
            >
              Generate
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="flex items-center space-x-6 border-b border-slate-200 pb-3 overflow-x-auto">
          {[
            "All",
            "Diseases",
            "Drugs",
            "Guidelines",
            "Research",
            "Technology",
          ].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`text-sm font-semibold whitespace-nowrap px-1 pb-2 border-b-2 transition-colors ${
                activeTab === cat
                  ? "text-primary-blue border-primary-blue"
                  : "text-slate-500 border-transparent hover:text-primary-blue"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {updates.length === 0 ? (
          <div className="text-center py-20 text-slate-500">
            No updates found matching your search criteria.
          </div>
        ) : (
          <div className="space-y-4">
            {updates.map((update) => (
              <motion.div
                key={update.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all group"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-grow space-y-3">
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-blue-50 text-primary-blue text-[10px] font-bold uppercase tracking-widest rounded">
                        {update.category}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(update.timestamp).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary-blue transition-colors">
                      {update.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed max-w-3xl">
                      {update.summary}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {update.specialties.map((s) => (
                        <span
                          key={s}
                          className="text-[11px] bg-slate-100 text-slate-600 px-2 py-1 rounded"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex md:flex-col items-center justify-center gap-2">
                    <button
                      onClick={() => handleSave(update)}
                      className={`flex-1 md:flex-none p-3 rounded-lg transition-all border ${
                        isArticleSaved(update.id)
                          ? "bg-blue-50 text-primary-blue border-blue-100 cursor-default"
                          : "hover:bg-slate-50 text-slate-400 hover:text-primary-blue border-transparent hover:border-slate-200"
                      }`}
                    >
                      {isArticleSaved(update.id) ? (
                        <CheckCircle size={18} />
                      ) : (
                        <Save size={18} />
                      )}
                    </button>
                    <button className="flex-1 md:flex-none p-3 rounded-lg hover:bg-slate-50 text-slate-400 hover:text-primary-blue transition-all border border-transparent hover:border-slate-200">
                      <BellOff size={18} />
                    </button>
                    <button
                      onClick={() =>
                        navigate(`/updates/${update.id}`, {
                          state: {
                            title: update.title,
                            summary: update.summary,
                            category: update.category,
                          },
                        })
                      }
                      className="flex-[2] md:flex-none px-4 py-2 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-primary-blue transition-colors whitespace-nowrap"
                    >
                      Open Full Article
                    </button>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                      Clinical Importance:
                    </span>
                    <p className="text-[12px] font-medium text-slate-600">
                      {update.clinicalImportance}
                    </p>
                  </div>
                  <div className="flex items-center space-x-3 hidden sm:flex">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div
                          key={i}
                          className="w-6 h-6 rounded-full bg-slate-200 border-2 border-white"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-slate-400">
                      1.2k doctors read this
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
