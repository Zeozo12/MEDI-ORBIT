import React from "react";
import { motion } from "motion/react";
import { ExternalLink, Mail, MessageSquare, CheckCircle } from "lucide-react";

export default function FeedbackPage() {
  const [submitted, setSubmitted] = React.useState(false);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-10 space-y-10">
      {!submitted ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-10"
        >
          <div className="space-y-3 text-center">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              We Value Your <span className="text-primary-blue">Feedback</span>
            </h1>
            <p className="text-sm text-slate-500">
              Help us improve the medical intelligence experience for you.
            </p>
          </div>

          <div className="bg-white p-8 md:p-10 rounded-xl shadow-sm border border-slate-200 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Feedback Type
                </label>
                <select className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-primary-blue focus:border-primary-blue text-sm text-slate-700 transition-all">
                  <option>Suggestion</option>
                  <option>Bug Report</option>
                  <option>Feature Request</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-primary-blue focus:border-primary-blue transition-all text-sm"
                  placeholder="dr.name@hospital.com"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider pl-1">
                Your Message
              </label>
              <textarea
                className="w-full h-32 px-4 py-3 bg-white border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-primary-blue focus:border-primary-blue resize-none transition-all text-sm"
                placeholder="How can we better support your clinical practice?"
              />
              <p className="text-[10px] text-slate-400 pl-1">
                Your feedback is securely stored and helps us improve the
                platform.
              </p>
            </div>

            <button
              onClick={() => setSubmitted(true)}
              className="w-full py-3 bg-primary-blue text-white text-sm font-bold rounded-lg shadow-sm hover:bg-blue-700 transition-colors"
            >
              Submit Feedback
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6 pt-4">
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-3 cursor-pointer hover:border-primary-blue/30 transition-colors group">
              <Mail className="text-primary-blue" size={20} />
              <div className="space-y-1">
                <h4 className="font-semibold text-slate-900 group-hover:text-primary-blue transition-colors text-sm">
                  Email Us
                </h4>
                <p className="text-xs text-slate-500">support@medi-orbit.com</p>
              </div>
            </div>
            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-3 cursor-pointer hover:border-primary-blue/30 transition-colors group">
              <MessageSquare
                className="text-slate-600 group-hover:text-primary-blue transition-colors"
                size={20}
              />
              <div className="space-y-1">
                <h4 className="font-semibold text-slate-900 group-hover:text-primary-blue transition-colors text-sm">
                  Live Chat
                </h4>
                <p className="text-xs text-slate-500">
                  Available Mon-Fri 9AM-5PM
                </p>
              </div>
            </div>
            <div className="p-6 bg-slate-900 text-white rounded-xl shadow-md space-y-3 cursor-pointer hover:bg-slate-800 transition-colors">
              <ExternalLink className="text-primary-blue" size={20} />
              <div className="space-y-1">
                <h4 className="font-semibold text-sm">Documentation</h4>
                <p className="text-xs text-slate-400">View Help Center</p>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="min-h-[50vh] flex flex-col items-center justify-center text-center space-y-6"
        >
          <div className="w-16 h-16 bg-accent-green rounded-full flex items-center justify-center text-white shadow-md">
            <CheckCircle size={32} />
          </div>
          <div className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Feedback Received
            </h2>
            <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
              Thank you for your feedback. Our team reviews every submission to
              ensure MEDI-ORBIT stays evidence-based and clinician-focused.
            </p>
          </div>
          <button
            onClick={() => setSubmitted(false)}
            className="px-8 py-3 mt-4 bg-slate-900 text-white text-sm font-bold rounded-lg shadow-sm hover:bg-primary-blue transition-colors"
          >
            Submit More Feedback
          </button>
        </motion.div>
      )}
    </div>
  );
}
