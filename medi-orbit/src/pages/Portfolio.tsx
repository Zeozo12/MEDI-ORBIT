import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Search,
  FileText,
  ChevronRight,
  Share2,
  Printer,
  ShieldCheck,
} from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";
import { Specialty } from "@/src/types";

export default function Portfolio() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [profile, setProfile] = useState<any>(() => {
    const userProfile = JSON.parse(localStorage.getItem("userProfile") || "{}");
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    return {
      fullName: userProfile.fullName || user.name || "Dr. Medical Professional",
      specialty: userProfile.specialty || user.specialty || "General Practice",
      country: userProfile.country || "Global",
      yearsExperience: userProfile.yearsExperience || "0",
      story: userProfile.story || "",
      achievements: userProfile.achievements || "",
      interests: userProfile.interests || "",
    };
  });
  const navigate = useNavigate();

  const handleShare = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        setToastMessage("Portfolio link copied to clipboard!");
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = window.location.href;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        textArea.remove();
        setToastMessage("Portfolio link copied to clipboard!");
      }
    } catch (err) {
      console.error("Failed to copy", err);
      setToastMessage("Failed to copy link.");
    }
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 relative">
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-2 rounded-lg shadow-lg z-50 text-sm">
          {toastMessage}
        </div>
      )}
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-8">
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                  {profile.fullName || "Dr. Medical Professional"}
                </h1>
                {profile.fullName && (
                  <ShieldCheck className="text-primary-blue" size={24} />
                )}
              </div>
              <p className="text-sm text-slate-500 font-medium">
                {profile.specialty || "General Practice"} •{" "}
                {profile.country || "Global"} • {profile.yearsExperience || "0"}{" "}
                Years Exp.
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handleShare}
                className="p-2.5 rounded-lg border border-slate-200 text-slate-400 hover:text-primary-blue hover:border-primary-blue hover:bg-blue-50 transition-all shadow-sm"
              >
                <Share2 size={18} />
              </button>
              <button className="p-2.5 rounded-lg border border-slate-200 text-slate-400 hover:text-primary-blue hover:border-primary-blue hover:bg-blue-50 transition-all shadow-sm">
                <Printer size={18} />
              </button>
              <button
                onClick={() => navigate("/onboarding")}
                className="px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-primary-blue transition-colors shadow-sm whitespace-nowrap"
              >
                Edit Profile
              </button>
            </div>
          </div>

          {/* Sections */}
          <div className="space-y-10">
            <section className="space-y-4">
              <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Clinical Story
              </h3>
              <p className="text-base text-slate-700 leading-relaxed">
                {profile.story ||
                  'Your story has not been shared yet. Update your "Know About You" profile to share your journey.'}
              </p>
            </section>

            <div className="grid md:grid-cols-2 gap-10">
              <section className="space-y-4">
                <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Professional Achievements
                </h3>
                <div className="prose prose-slate prose-sm text-slate-600 whitespace-pre-wrap leading-relaxed">
                  {profile.achievements ||
                    "Share your memberships, fellowships, and clinical milestones."}
                </div>
              </section>
              <section className="space-y-4">
                <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Areas of Interest
                </h3>
                <div className="prose prose-slate prose-sm text-slate-600 whitespace-pre-wrap leading-relaxed">
                  {profile.interests ||
                    "Specific medical focus areas appear here."}
                </div>
              </section>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          <section className="bg-slate-50 rounded-xl border border-slate-200 p-8 space-y-6 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Clinical Timeline
            </h3>
            <p className="text-[11px] text-slate-500 font-medium tracking-wider uppercase">
              Your Evolving Medical Knowledge Map
            </p>
            <div className="relative pl-6 space-y-6 before:absolute before:inset-y-0 before:left-[11px] before:w-[2px] before:bg-slate-200">
              <div className="relative">
                <span className="absolute -left-8 top-1 w-3 h-3 rounded-full bg-primary-blue border-2 border-white shadow-sm"></span>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                  Today
                </p>
                <p className="text-sm font-semibold text-slate-800">
                  Learned & Reviewed
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  3 new guideline updates and 2 research articles summarized.
                </p>
              </div>
              <div className="relative">
                <span className="absolute -left-8 top-1 w-3 h-3 rounded-full bg-secondary-cyan border-2 border-white shadow-sm"></span>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                  Yesterday
                </p>
                <p className="text-sm font-semibold text-slate-800">
                  Cases Solved
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Acute Coronary Syndrome case successfully managed in
                  simulations.
                </p>
              </div>
              <div className="relative">
                <span className="absolute -left-8 top-1 w-3 h-3 rounded-full bg-accent-green border-2 border-white shadow-sm"></span>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">
                  This Week
                </p>
                <p className="text-sm font-semibold text-slate-800">
                  Skills & Weaknesses
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Improved: ECG interpretation. Needs focus: Acid-base
                  disorders.
                </p>
              </div>
            </div>
            <button
              onClick={() =>
                navigate("/tutor", {
                  state: {
                    initialPrompt: `Generate my weekly personalized medical report including specialty highlights, new drugs, new guidelines, research summaries, recommended cases, and suggested topics based on my profile: ${JSON.stringify(profile)}`,
                  },
                })
              }
              className="w-full py-3 mt-4 text-[11px] font-bold text-primary-blue border border-primary-blue/20 bg-blue-50/50 rounded-lg hover:bg-primary-blue hover:text-white transition-colors uppercase tracking-wider"
            >
              Generate Detailed Report
            </button>
          </section>

          <section className="space-y-4">
            <h3 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider px-1">
              Case Portfolio
            </h3>
            <div className="space-y-2">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="group p-4 bg-white border border-slate-200 rounded-lg hover:border-primary-blue hover:shadow-md transition-all flex items-center justify-between shadow-sm cursor-pointer"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 rounded-md bg-blue-50 flex items-center justify-center text-primary-blue">
                      <FileText size={18} />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold text-slate-900 group-hover:text-primary-blue transition-colors">
                        Acute Coronary Syndrome
                      </p>
                      <p className="text-[10px] text-slate-500 font-medium">
                        Advanced • 24 Apr 2026
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    size={16}
                    className="text-slate-300 group-hover:text-primary-blue"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
