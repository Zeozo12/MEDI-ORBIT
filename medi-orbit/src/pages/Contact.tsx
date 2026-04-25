import React from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-200 p-10 text-center space-y-8"
      >
        <div className="w-16 h-16 bg-blue-50 text-primary-blue rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Phone size={32} />
        </div>
        
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Contact Us
          </h1>
          <p className="text-slate-500 max-w-lg mx-auto">
            Have questions about MEDI-ORBIT? We are here to help. Reach out to us using the contact information below.
          </p>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col items-center gap-6">
          <div className="flex items-center gap-4 text-lg">
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
              <Phone size={20} />
            </div>
            <a href="tel:0564055091" className="font-bold text-primary-blue hover:underline">
              056 405 5091
            </a>
          </div>
          <div className="flex items-center gap-4 text-lg">
            <div className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
              <Mail size={20} />
            </div>
            <span className="font-medium text-slate-700">support@medi-orbit.com</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
