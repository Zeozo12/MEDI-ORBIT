import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import DailyUpdates from "./pages/DailyUpdates";
import SpecialtyFeed from "./pages/SpecialtyFeed";
import CaseGenerator from "./pages/CaseGenerator";
import AITutor from "./pages/AITutor";
import Onboarding from "./pages/Onboarding";
import Portfolio from "./pages/Portfolio";
import SavedItems from "./pages/SavedItems";
import FeedbackPage from "./pages/Feedback";
import SecurityPage from "./pages/Security";
import PrivacyPage from "./pages/Privacy";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Article from "./pages/Article";
import EmergencyMode from "./pages/EmergencyMode";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ClinicalShadowing from "./pages/ClinicalShadowing";
import GuidelineDelta from "./pages/GuidelineDelta";
import MedicalWhiteboard from "./pages/MedicalWhiteboard";
import MistakeDetector from "./pages/MistakeDetector";
import { motion, AnimatePresence } from "motion/react";

function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/updates" element={<DailyUpdates />} />
          <Route path="/updates/:id" element={<Article />} />
          <Route path="/specialty/:specialty" element={<SpecialtyFeed />} />
          <Route path="/cases" element={<CaseGenerator />} />
          <Route path="/tutor" element={<AITutor />} />
          <Route path="/shadowing" element={<ClinicalShadowing />} />
          <Route path="/guideline-delta" element={<GuidelineDelta />} />
          <Route path="/whiteboard" element={<MedicalWhiteboard />} />
          <Route path="/mistake-detector" element={<MistakeDetector />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/saved" element={<SavedItems />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/security" element={<SecurityPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/emergency" element={<EmergencyMode />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/terms" element={<div>Terms and Conditions</div>} />
          <Route
            path="/free-access-policy"
            element={<div>Free Access Policy</div>}
          />
        </Route>
      </Routes>
    </Router>
  );
}
