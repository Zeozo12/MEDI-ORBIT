import React from "react";
import { motion } from "motion/react";
import { Shield } from "lucide-react";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-primary-blue text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Shield size={32} />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
            MEDI‑ORBIT
          </h1>
          <p className="text-xl text-slate-500">
            Full Platform Description (Ultra-Detailed)
          </p>
        </div>

        <div className="prose prose-slate max-w-none text-slate-600 space-y-8">
          <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mt-0">Overview</h2>
            <p>
              MEDI‑ORBIT is a next‑generation medical intelligence platform designed for doctors, specialists, residents, and medical students. It delivers real‑time medical updates, AI‑powered clinical insights, personalized learning, and professional development tools in one unified system.
            </p>
            <p>
              The platform is built to feel like a daily medical companion — always updated, always structured, always evidence‑based.
            </p>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mt-0">Core Mission</h2>
            <p>To provide every doctor with:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>The latest medical knowledge</li>
              <li>Personalized learning</li>
              <li>Clinical reasoning tools</li>
              <li>Professional development</li>
              <li>A clean, modern, distraction‑free interface</li>
              <li>100% free access</li>
            </ul>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mt-0">Core Features (Extremely Detailed)</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-800">1. Daily Medical Updates</h3>
                <p>The platform delivers real‑time updates in 5 categories: New diseases & outbreaks, New drug approvals & withdrawals, Updated clinical guidelines, Important research & clinical trials, and New medical technologies.</p>
                <p className="text-sm">Each update includes: Title, Summary, Clinical importance, Relevant specialties, Save button, Notification toggle, &quot;Open Full Article&quot; button.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-800">2. Magazine‑Style Medical Articles</h3>
                <p>Generates full, structured, evidence-based, professional, never fictional articles containing: Epidemiology, Etiology, Pathophysiology, Clinical presentation, Diagnosis, Investigations, Imaging, Differential diagnoses, Management overview, Complications, Prognosis, Prevention, What&apos;s new, Specialty relevance, Key takeaways, and Full references.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-800">3. AI Medical Tutor</h3>
                <p>Adapts to specialty, experience, interests, saved items, and quiz performance. Doctors receive structured explanations, guideline-based summaries, clinical reasoning, specialty-specific insights, and learning cards.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-800">4. Case Generator</h3>
                <p>Generates realistic clinical cases with HPI, PMH, Medications, Allergies, Family/Social History, Physical Exam, Investigations, Differentials, Management, and Complications. Cases are realistic, evidence-based, specialty-specific, and difficulty-adaptive.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-800">5. Quiz System</h3>
                <p>3–6 MCQs per article with correct answers, explanations, save results, and performance tracking.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-800">6. Know About You & 7. Doctor Portfolio Page</h3>
                <p>Personalization and an auto-generated professional CV-style page with Verification badge.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-800">8. Verification Badge</h3>
                <p>Verified doctors receive a blue medical shield badge after submitting license number, hospital, and country.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-800">9. Weekly Personalized Medical Report</h3>
                <p>Specialty highlights, new drugs/guidelines, research summaries, recommended cases, quiz performance, suggested topics, and personalized insights.</p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-800">10. Emergency Mode</h3>
                <p>Fast-access emergency protocols (Stroke, STEMI, Sepsis, Trauma, Airway, ACLS/BLS, Pediatric emergencies, Toxicology) in a high-contrast, distraction-free UI.</p>
              </div>

              {/* ... adding other key sections briefly ... */}
              <div>
                <h3 className="text-lg font-bold text-slate-800">11-19. Advanced Professional Tools</h3>
                <p>Research Summarizer, Drug Interaction Checker, Guideline Navigator, Journal Mode, Hospital Mode, Reputation System, Voice Mode, Smart Bookmarking, and AI Mentor Mode.</p>
              </div>
            </div>
          </section>

          <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900 mt-0">Design Philosophy & Security</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-slate-800 mb-2">Design</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Clean & Minimal</li>
                  <li>Professional</li>
                  <li>No childish elements</li>
                  <li>No emojis</li>
                  <li>No bright colors</li>
                  <li>No clutter</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-2">Security & Privacy</h3>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Encrypted</li>
                  <li>No patient data</li>
                  <li>No ads</li>
                  <li>No selling data</li>
                  <li>No tracking</li>
                  <li>No monetization</li>
                  <li>100% free</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-slate-900 text-white p-8 rounded-2xl shadow-sm text-center">
            <h2 className="text-2xl font-bold mt-0 mb-4 text-white">Summary</h2>
            <p className="text-slate-300">
              MEDI‑ORBIT is a complete medical intelligence ecosystem that combines real‑time updates, AI reasoning, personalized learning, professional development, clinical tools, emergency tools, research tools, and portfolio tools all in one platform. All free. All professional.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
