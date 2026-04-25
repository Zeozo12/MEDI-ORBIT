import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Use email part as name if no actual backend is hooked up
    const namePart = email.split("@")[0];
    const formattedName =
      "Dr. " + namePart.charAt(0).toUpperCase() + namePart.slice(1);

    // Simulate login
    localStorage.setItem(
      "user",
      JSON.stringify({ name: formattedName, specialty: "General Practice" }),
    );
    window.dispatchEvent(new Event("auth-change"));
    navigate("/");
  };

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm bg-white p-10 rounded-xl shadow-md border border-slate-200 space-y-8"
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
            Welcome Back
          </h1>
          <p className="text-slate-500 text-sm">
            Continue your medical journey
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
              Email Address
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none transition-all text-sm"
              placeholder="dr.name@hospital.com"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none transition-all text-sm"
              placeholder="••••••••"
            />
          </div>

          <div className="flex items-center justify-between px-1 pt-1">
            <button
              type="button"
              className="text-xs font-semibold text-primary-blue hover:text-blue-700"
            >
              Forgot Password?
            </button>
            <button
              type="button"
              onClick={() => navigate("/signup")}
              className="text-xs font-semibold text-slate-500 hover:text-slate-900"
            >
              Create Account
            </button>
          </div>

          <button
            type="submit"
            className="w-full py-3 mt-2 bg-primary-blue text-white text-sm font-bold rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
          >
            Log In
          </button>
        </form>
      </motion.div>
    </div>
  );
}
