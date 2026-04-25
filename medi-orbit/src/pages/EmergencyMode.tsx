import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  Zap,
  AlertCircle,
  Heart,
  Brain,
  Wind,
  Thermometer,
  ShieldAlert,
  ChevronRight,
  ArrowLeft,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { aiService } from "../services/aiService";

export default function EmergencyMode() {
  const navigate = useNavigate();
  const [activeProtocol, setActiveProtocol] = useState<string | null>(null);
  const [protocolContent, setProtocolContent] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const protocols = [
    { title: "Stroke Protocol", icon: Brain, color: "text-red-500" },
    { title: "STEMI Protocol", icon: Heart, color: "text-red-500" },
    { title: "Sepsis Protocol", icon: Activity, color: "text-red-500" },
    { title: "Trauma Protocol", icon: ShieldAlert, color: "text-red-500" },
    { title: "Airway Management", icon: Wind, color: "text-red-500" },
    { title: "Toxicology", icon: AlertCircle, color: "text-red-500" },
  ];

  const handleOpenProtocol = async (title: string) => {
    setActiveProtocol(title);
    setIsLoading(true);
    setProtocolContent(null);
    try {
      const response = await aiService.generateChatResponse(
        `Provide an emergency medical protocol summary for ${title}. Include immediate actions, primary assessments, standard algorithms, and red flags. Keep it extremely concise, life-saving focused, and structured with clear headings.`,
      );
      setProtocolContent(response);
    } catch (e) {
      console.error(e);
      setProtocolContent(
        "Failed to load protocol. Please refer to local hospital guidelines immediately.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950 p-4 md:p-12 overflow-y-auto text-white">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-black uppercase tracking-tight text-red-500">
              Emergency Mode
            </h1>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
              Life-Saving Fast Clinical Reference
            </p>
          </div>
          <button
            onClick={() => {
              if (activeProtocol) {
                setActiveProtocol(null);
                setProtocolContent(null);
              } else {
                navigate("/");
              }
            }}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/10"
          >
            <ArrowLeft size={24} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          {!activeProtocol ? (
            <motion.div
              key="menu"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {protocols.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleOpenProtocol(p.title)}
                    className="flex items-center justify-between p-6 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all text-left group shadow-sm"
                  >
                    <div className="flex items-center space-x-4">
                      <div
                        className={`p-3 bg-slate-900 rounded-lg shadow-inner ${p.color}`}
                      >
                        <p.icon size={24} />
                      </div>
                      <span className="text-lg font-bold uppercase tracking-tight">
                        {p.title}
                      </span>
                    </div>
                    <ChevronRight
                      size={20}
                      className="text-slate-600 group-hover:text-slate-400"
                    />
                  </button>
                ))}
              </div>

              <div className="p-8 bg-red-950/20 border border-red-900/30 rounded-xl space-y-4 mt-8">
                <h2 className="text-xl font-black uppercase tracking-tight text-red-500 flex items-center gap-2">
                  <Activity size={24} />
                  ACLS / BLS Summaries
                </h2>
                <div className="space-y-3 text-sm text-slate-400 font-medium leading-relaxed">
                  <p className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500/50 shrink-0" />
                    High-quality CPR: 100-120 bpm, 2-2.4 inches depth.
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500/50 shrink-0" />
                    Epinephrine: 1mg every 3-5 mins.
                  </p>
                  <p className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500/50 shrink-0" />
                    Amiodarone: 300mg bolus, then 150mg.
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="protocol"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white/5 border border-white/10 rounded-xl p-8"
            >
              <h2 className="text-2xl font-black text-red-400 uppercase tracking-tight mb-6 border-b border-white/10 pb-4">
                {activeProtocol}
              </h2>
              {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 space-y-4">
                  <Loader2 size={48} className="text-red-500 animate-spin" />
                  <p className="text-slate-400 uppercase tracking-widest text-xs font-bold">
                    Retreiving Protocol...
                  </p>
                </div>
              ) : (
                <div className="prose prose-invert max-w-none text-slate-300 font-sans text-sm leading-relaxed whitespace-pre-wrap markdown-body">
                  {protocolContent}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="text-center pt-8 border-t border-white/10 pb-12 mt-8">
          <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest leading-relaxed">
            No drug doses provided. Follow local hospital protocols.
            Evidence-based principles only.
          </p>
        </div>
      </div>
    </div>
  );
}
