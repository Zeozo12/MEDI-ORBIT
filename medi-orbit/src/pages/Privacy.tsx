import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Shield,
  Lock,
  Eye,
  CheckCircle,
  Database,
  Trash2,
  Globe,
  Scale,
  Cookie,
} from "lucide-react";

export default function PrivacyPage() {
  const sections = [
    {
      title: "What Data Is Collected",
      desc: "We collect your professional profile (name, specialty, country), clinical interests, and learning activity (saved items, quiz scores).",
      icon: Database,
    },
    {
      title: "Why It Is Collected",
      desc: "To personalize your AI Mentor, curate specialty-specific updates, and generate your weekly medical intelligence reports.",
      icon: Shield,
    },
    {
      title: "How Data Is Used",
      desc: "Used strictly within the platform to enhance your professional development. We never share your data with pharmaceutical or insurance companies.",
      icon: Eye,
    },
    {
      title: "User Rights",
      desc: "You have the right to access, export, or permanently delete your data at any time from your settings.",
      icon: Scale,
    },
    {
      title: "Cookie Policy",
      desc: "We only use essential functional cookies to keep you logged in. No tracking or advertising cookies.",
      icon: Cookie,
    },
    {
      title: "Data Deletion",
      desc: "Upon account deletion, all personal records are scrubbed from our systems permanently.",
      icon: Trash2,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-12">
      <div className="max-w-3xl space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Privacy & Data Rights
        </h1>
        <p className="text-sm text-slate-500">
          Your professional journey is private. We ensure it stays that way.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -4 }}
            className="p-8 bg-white border border-slate-200 rounded-xl shadow-sm space-y-5 transition-all hover:shadow-md hover:border-slate-300"
          >
            <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center text-primary-blue">
              <s.icon size={24} />
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-10 flex flex-col items-center text-center space-y-6 shadow-sm">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary-blue shadow-sm border border-slate-100">
          <Globe size={32} />
        </div>
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Global Compliance
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            MEDI-ORBIT adheres to international medical data privacy standards.
            We prioritize your professional integrity above all else. Your data
            is encrypted and used only to serve your clinical intelligence
            needs.
          </p>
        </div>
      </div>
    </div>
  );
}
