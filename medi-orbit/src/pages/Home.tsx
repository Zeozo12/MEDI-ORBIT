import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import SpecialtySelector from "@/src/components/common/SpecialtyCard";
import { Specialty } from "@/src/types";
import { ArrowRight } from "lucide-react";

const specialties: Specialty[] = [
  "Cardiology",
  "Internal Medicine",
  "Surgery",
  "Pediatrics",
  "Emergency Medicine",
  "Dermatology",
  "Neurology",
  "Obstetrics & Gynecology",
  "Radiology",
  "Critical Care",
  "Infectious Diseases",
  "Endocrinology",
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="space-y-12 pb-24">
      {/* Hero Section */}
      <section className="relative px-8 pt-16 pb-24 overflow-hidden bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto text-center space-y-6 relative z-10">
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight"
          >
            Your AI Medical <br />
            <span className="text-primary-blue">Update Assistant</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-500 max-w-2xl mx-auto"
          >
            Daily evidence-based updates for every doctor. Structured, reliable,
            and tailored to your clinical specialty.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            {localStorage.getItem("user") ? (
              <button
                onClick={() => navigate("/updates")}
                className="px-6 py-3 bg-primary-blue text-white text-sm font-bold rounded-lg shadow hover:bg-blue-800 transition-colors"
              >
                Go to Dashboard
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate("/signup")}
                  className="px-6 py-3 bg-primary-blue text-white text-sm font-bold rounded-lg shadow hover:bg-blue-800 transition-colors"
                >
                  Sign Up
                </button>
                <button
                  onClick={() => navigate("/login")}
                  className="px-6 py-3 bg-slate-50 text-slate-700 text-sm font-bold rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors"
                >
                  Log In
                </button>
              </>
            )}
            <button
              onClick={() => navigate("/updates")}
              className="px-6 py-3 bg-transparent text-slate-600 text-sm font-bold rounded-lg border border-slate-200 hover:border-primary-blue hover:text-primary-blue transition-colors"
            >
              Explore Updates
            </button>
          </motion.div>
        </div>
      </section>

      {/* Specialty Selector Grid */}
      <section className="max-w-7xl mx-auto px-8 space-y-8">
        <div className="text-left space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Explore by Specialty
          </h2>
          <p className="text-slate-500 text-sm">
            Select your area of expertise for specialized medical intelligence.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {specialties.map((s) => (
            <SpecialtySelector
              key={s}
              specialty={s}
              onClick={(sel) =>
                navigate(`/specialty/${encodeURIComponent(sel)}`)
              }
            />
          ))}
        </div>
      </section>

      {/* Daily Preview Section */}
      <section className="max-w-7xl mx-auto px-8 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            Today's Top Updates
          </h2>
          <button
            onClick={() => navigate("/updates")}
            className="flex items-center space-x-2 text-primary-blue text-sm font-bold hover:underline tracking-tight"
          >
            <span>View All</span>
            <ArrowRight size={16} />
          </button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((id) => (
            <motion.div
              key={id}
              whileHover={{ y: -4 }}
              className="p-5 bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer border-l-4 border-l-primary-blue flex flex-col"
              onClick={() => navigate(`/updates/${id}`)}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="text-[10px] font-bold text-primary-blue uppercase tracking-widest bg-blue-50 px-2 py-0.5 rounded">
                  Guideline
                </span>
                <span className="text-slate-400 text-xs">12h ago</span>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">
                Updated ESC Guidelines for Management of Chronic Coronary
                Syndromes
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed line-clamp-2 mb-4">
                Key updates on diagnostic imaging, pharmacological management,
                and revascularization strategies for stable patients.
              </p>
              <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                <div className="flex gap-2">
                  <span className="text-[11px] bg-slate-100 px-2 py-1 rounded text-slate-600">
                    Cardiology
                  </span>
                  <span className="text-[11px] bg-slate-100 px-2 py-1 rounded text-slate-600">
                    Internal Med
                  </span>
                </div>
                <button className="text-primary-blue font-semibold text-xs flex items-center gap-1 uppercase tracking-tight hover:underline">
                  Open Article <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
