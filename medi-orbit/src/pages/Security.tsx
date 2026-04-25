import React from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  Lock,
  Eye,
  CheckCircle,
  Database,
  Trash2,
} from "lucide-react";

export default function SecurityPage() {
  const sections = [
    {
      title: "Data Encryption",
      desc: "All medical intelligence and personal data are encrypted in transit via SSL/TLS and at rest using 256-bit AES encryption.",
      icon: ShieldCheck,
    },
    {
      title: "Authentication Security",
      desc: "Secure Firebase-powered authentication with enterprise-grade MFA support. Your login is yours alone.",
      icon: Lock,
    },
    {
      title: "No Patient Data Stored",
      desc: "MEDI-ORBIT is designed for clinician learning. We never request, process, or store patient-identifiable information.",
      icon: Eye,
    },
    {
      title: "Compliance Standards",
      desc: "Adhering to medical data privacy standards and best practices for clinical software security.",
      icon: CheckCircle,
    },
    {
      title: "Privacy Protection",
      desc: 'Your "Know About You" data is used strictly for AI personalization and is never shared with third parties.',
      icon: Database,
    },
    {
      title: "Data Deletion Policy",
      desc: "You have total control. Delete your account and all associated data permanently with a single request.",
      icon: Trash2,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-12">
      <div className="max-w-3xl space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Security & Integrity
        </h1>
        <p className="text-sm text-slate-500">
          Built to the rigorous standards of your medical practice.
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

      <div className="bg-slate-900 rounded-xl p-10 text-center space-y-6 shadow-md border border-slate-800">
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Committed to clinical trust.
        </h2>
        <p className="text-sm text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Our platform is fully funded to remain free for doctors, ensuring that
          high-quality medical intelligence is never locked behind paywalls or
          compromised by advertisement-driven data mining.
        </p>
        <button className="px-8 py-3 bg-primary-blue text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
          Download Security Whitepaper
        </button>
      </div>
    </div>
  );
}
