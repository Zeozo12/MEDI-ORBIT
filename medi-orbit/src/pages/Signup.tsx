import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { Specialty } from "@/src/types";

export default function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    specialty: "" as Specialty | "",
    country: "",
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

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem(
      "user",
      JSON.stringify({ name: formData.name, specialty: formData.specialty }),
    );
    window.dispatchEvent(new Event("auth-change"));
    navigate("/onboarding");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl bg-white p-8 md:p-12 rounded-xl shadow-md border border-slate-200 space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-primary-blue rounded-lg mx-auto flex items-center justify-center mb-4">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 4V20M4 12H20"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Create Your Account
          </h1>
          <p className="text-slate-500 text-sm">
            Join 50k+ doctors on MEDI-ORBIT
          </p>
        </div>

        <form onSubmit={handleSignup} className="space-y-5">
          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Full Name
              </label>
              <input
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-primary-blue focus:border-primary-blue transition-all text-sm"
                placeholder="Dr. John Doe"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Email Address
              </label>
              <input
                required
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-primary-blue focus:border-primary-blue transition-all text-sm"
                placeholder="dr@hospital.com"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Specialty
              </label>
              <select
                required
                value={formData.specialty}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    specialty: e.target.value as Specialty,
                  })
                }
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-primary-blue focus:border-primary-blue transition-all text-sm text-slate-700"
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
                Country
              </label>
              <input
                required
                value={formData.country}
                onChange={(e) =>
                  setFormData({ ...formData, country: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-primary-blue focus:border-primary-blue transition-all text-sm"
                placeholder="Country Name"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
              Password
            </label>
            <input
              required
              type="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-primary-blue focus:border-primary-blue transition-all text-sm"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-4 bg-primary-blue text-white text-sm font-bold rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
          >
            Create Free Account
          </button>
        </form>

        <div className="text-center pt-2">
          <button
            onClick={() => navigate("/login")}
            className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors"
          >
            Already have an account?{" "}
            <span className="text-primary-blue">Log In</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
