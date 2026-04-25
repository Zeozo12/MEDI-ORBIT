import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  const links = [
    "About",
    "Contact",
    "Terms",
    "Privacy",
    "Security",
    "Feedback",
    "Free Access Policy",
  ];

  return (
    <footer className="bg-white border-t border-slate-200 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 text-center">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3 mb-6">
          {links.map((link) => (
            <Link
              key={link}
              to={`/${link.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-[11px] font-bold text-slate-500 uppercase tracking-wider hover:text-primary-blue transition-colors"
            >
              {link}
            </Link>
          ))}
        </div>
        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1">
          Daily medical intelligence for every doctor.
        </p>
        <p className="text-[11px] text-slate-400">
          MEDI-ORBIT is 100% free. This platform is free for all doctors.
        </p>
        <div className="mt-8 flex justify-center">
          <span className="text-primary-blue font-bold tracking-tight">
            MEDI-ORBIT
          </span>
        </div>
      </div>
    </footer>
  );
}
