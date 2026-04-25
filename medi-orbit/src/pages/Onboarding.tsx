import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Specialty } from "@/src/types";

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState(() => {
    const existingUser = JSON.parse(localStorage.getItem("user") || "{}");
    const existingProfile = JSON.parse(
      localStorage.getItem("userProfile") || "{}",
    );
    return {
      fullName:
        existingProfile.fullName ||
        existingUser.name?.replace("Dr. ", "") ||
        "",
      country: existingProfile.country || "",
      age: existingProfile.age || "",
      specialty:
        existingProfile.specialty ||
        existingUser.specialty ||
        ("" as Specialty | ""),
      yearsExperience: existingProfile.yearsExperience || "",
      achievements: existingProfile.achievements || "",
      story: existingProfile.story || "",
      interests: existingProfile.interests || "",
    };
  });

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

  const handleSave = () => {
    // Save to local storage for now
    localStorage.setItem("userProfile", JSON.stringify(formData));
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const newName = formData.fullName.startsWith("Dr.")
      ? formData.fullName
      : "Dr. " + formData.fullName;
    localStorage.setItem(
      "user",
      JSON.stringify({ ...user, name: newName, specialty: formData.specialty }),
    );
    window.dispatchEvent(new Event("auth-change"));
    setStep(3);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 min-h-[80vh] flex flex-col justify-center">
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8 bg-white p-8 md:p-12 rounded-xl shadow-sm border border-slate-200"
        >
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Tell Us About Your{" "}
              <span className="text-primary-blue">Medical Journey</span>
            </h1>
            <p className="text-slate-500 text-sm">
              This helps us personalize your updates, cases, and weekly reports.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Full Name
              </label>
              <input
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none transition-all text-sm"
                placeholder="Dr. Smith"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Country
              </label>
              <input
                value={formData.country}
                onChange={(e) =>
                  setFormData({ ...formData, country: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none transition-all text-sm"
                placeholder="United Kingdom"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Specialty
              </label>
              <select
                value={formData.specialty}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    specialty: e.target.value as Specialty,
                  })
                }
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none transition-all text-sm text-slate-700"
              >
                <option value="">Select Specialty</option>
                {specialties.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Years of Experience
              </label>
              <input
                type="number"
                value={formData.yearsExperience}
                onChange={(e) =>
                  setFormData({ ...formData, yearsExperience: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none transition-all text-sm"
                placeholder="e.g. 12"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-3 bg-primary-blue text-white text-sm font-bold rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
            >
              Continue
            </button>
            <button
              onClick={() => navigate("/")}
              className="px-6 py-3 bg-white text-slate-500 text-sm font-bold rounded-lg border border-slate-200 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              Skip for Now
            </button>
          </div>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8 bg-white p-8 md:p-12 rounded-xl shadow-sm border border-slate-200"
        >
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Your Professional{" "}
              <span className="text-primary-blue">Portfolio Details</span>
            </h2>
            <p className="text-slate-500 text-sm">
              Provide deeper context to your AI Mentor.
            </p>
          </div>

          <div className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Professional Achievements
              </label>
              <textarea
                value={formData.achievements}
                onChange={(e) =>
                  setFormData({ ...formData, achievements: e.target.value })
                }
                className="w-full h-24 px-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none resize-none transition-all text-sm"
                placeholder="Fellowships, research grants, clinical awards..."
              />
              <p className="text-[10px] text-slate-400 pl-1">
                Your information is private and used only to personalize your AI
                experience.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Your Story / Background
              </label>
              <textarea
                value={formData.story}
                onChange={(e) =>
                  setFormData({ ...formData, story: e.target.value })
                }
                className="w-full h-24 px-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none resize-none transition-all text-sm"
                placeholder="What drives your medical practice?"
              />
              <p className="text-[10px] text-slate-400 pl-1">
                Your information is private and used only to personalize your AI
                experience.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Areas of Interest
              </label>
              <textarea
                value={formData.interests}
                onChange={(e) =>
                  setFormData({ ...formData, interests: e.target.value })
                }
                className="w-full h-24 px-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none resize-none transition-all text-sm"
                placeholder="Specific diseases, technologies, or health policies you care about."
              />
              <p className="text-[10px] text-slate-400 pl-1">
                Your information is private and used only to personalize your AI
                experience.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleSave}
              className="px-6 py-3 bg-primary-blue text-white text-sm font-bold rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
            >
              Save My Profile
            </button>
            <button
              onClick={() => setStep(1)}
              className="px-6 py-3 bg-white text-slate-500 text-sm font-bold rounded-lg border border-slate-200 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              Back
            </button>
          </div>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-grow flex flex-col items-center justify-center text-center space-y-6"
        >
          <div className="w-20 h-20 bg-accent-green rounded-full flex items-center justify-center text-white shadow-lg mx-auto">
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 6L9 17L4 12"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">
              Thank you, Dr. {formData.fullName || "Smith"}
            </h2>
            <p className="text-slate-500 text-sm max-w-sm mx-auto leading-relaxed">
              Your journey matters — and we're honored to support your growth.
              Your experience will help us tailor updates specifically for you.
            </p>
          </div>
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-primary-blue transition-colors shadow-sm"
          >
            Go to Dashboard
          </button>
        </motion.div>
      )}
    </div>
  );
}
