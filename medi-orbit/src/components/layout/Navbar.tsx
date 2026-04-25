import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Bookmark, User, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/src/lib/utils";

export default function Navbar() {
  const location = useLocation();
  const [isProfileOpen, setIsProfileOpen] = React.useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = React.useState(false);
  const [isToolsOpen, setIsToolsOpen] = React.useState(false);
  const [hasClearedAlerts, setHasClearedAlerts] = React.useState(false);
  const [user, setUser] = React.useState<{
    name: string;
    specialty: string;
  } | null>(null);

  React.useEffect(() => {
    const checkUser = () => {
      const stored = localStorage.getItem("user");
      if (stored) {
        try {
          setUser(JSON.parse(stored));
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    checkUser();
    window.addEventListener("storage", checkUser);
    window.addEventListener("auth-change", checkUser);
    return () => {
      window.removeEventListener("storage", checkUser);
      window.removeEventListener("auth-change", checkUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("auth-change"));
    setIsProfileOpen(false);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Daily Updates", path: "/updates" },
    { name: "Cases", path: "/cases" },
    { name: "AI Tutor", path: "/tutor" },
    { name: "Emergency", path: "/emergency" },
  ];

  return (
    <nav className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8 shrink-0 sticky top-0 z-50 shadow-sm relative">
      <div className="flex items-center gap-10">
        <Link to="/" className="flex items-center gap-2 group">
          <motion.div
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="w-8 h-8 bg-primary-blue rounded flex items-center justify-center shrink-0"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12h14"></path>
              <circle cx="12" cy="12" r="9" strokeOpacity="0.3"></circle>
            </svg>
          </motion.div>
          <span className="font-bold text-xl tracking-tight text-primary-blue whitespace-nowrap">
            MEDI‑ORBIT
          </span>
        </Link>

        <div className="flex md:flex items-center gap-1.5 p-1 bg-slate-50/50 rounded-lg overflow-x-auto max-w-[50vw] hide-scrollbar">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "relative px-4 py-2 rounded-md text-[13px] font-semibold transition-colors z-10 whitespace-nowrap",
                  isActive
                    ? "text-primary-blue"
                    : "text-slate-500 hover:text-slate-800",
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute inset-0 bg-white rounded-md shadow-sm border border-slate-200 z-[-1]"
                    initial={false}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
                {link.name}
              </Link>
            );
          })}

          <div className="relative">
            <button
              onClick={() => {
                setIsToolsOpen(!isToolsOpen);
                setIsProfileOpen(false);
                setIsNotificationsOpen(false);
              }}
              className="relative px-4 py-2 rounded-md text-[13px] font-semibold text-slate-500 hover:text-slate-800 transition-colors z-10 flex items-center gap-1"
            >
              Tools{" "}
              <ChevronDown
                size={14}
                className={cn(
                  "transition-transform",
                  isToolsOpen && "rotate-180",
                )}
              />
            </button>
            <AnimatePresence>
              {isToolsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full mt-2 w-56 bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden py-2 z-50 text-left"
                >
                  {[
                    { name: "Clinical Shadowing", path: "/shadowing" },
                    {
                      name: "Guideline Delta Engine",
                      path: "/guideline-delta",
                    },
                    { name: "Medical Whiteboard", path: "/whiteboard" },
                    { name: "Mistake Detector", path: "/mistake-detector" },
                  ].map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className="block px-5 py-2.5 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-primary-blue transition-colors"
                      onClick={() => setIsToolsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <div className="relative flex items-center">
          <button
            onClick={() => {
              setIsNotificationsOpen(!isNotificationsOpen);
              setIsProfileOpen(false);
            }}
            className="relative p-2 text-slate-400 hover:text-primary-blue hover:bg-slate-50 rounded-full transition-all"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
            </svg>
            {!hasClearedAlerts && (
              <span className="absolute top-1 right-2 w-3 h-3 bg-red-500 flex items-center justify-center rounded-full border-2 border-white" />
            )}
          </button>

          <AnimatePresence>
            {isNotificationsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-full mt-2 w-72 bg-white border border-slate-200 shadow-xl rounded-xl py-2 z-50 text-left"
              >
                <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">
                    Notifications
                  </span>
                  {!hasClearedAlerts && (
                    <button
                      onClick={() => setHasClearedAlerts(true)}
                      className="text-xs text-primary-blue hover:underline"
                    >
                      Mark read
                    </button>
                  )}
                </div>

                <div className="flex flex-col max-h-[300px] overflow-y-auto">
                  {!hasClearedAlerts ? (
                    <div className="px-4 py-3 hover:bg-slate-50 cursor-pointer transition-colors">
                      <p className="text-[13px] font-semibold text-slate-800">
                        New Clinical Guidelines Available
                      </p>
                      <p className="text-[11.5px] text-slate-500 mt-1 leading-relaxed">
                        Check out the latest AHA/ACC updates.
                      </p>
                    </div>
                  ) : (
                    <div className="px-4 py-8 text-center text-slate-400 text-[13px]">
                      No new notifications
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <Link
          to="/saved"
          className="p-2 text-slate-400 hover:text-primary-blue hover:bg-slate-50 rounded-full transition-all"
        >
          <Bookmark size={20} strokeWidth={2} />
        </Link>

        <div className="relative flex items-center gap-4 pl-4 sm:pl-6 border-l border-slate-200">
          {!user ? (
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                to="/login"
                className="text-[13px] font-semibold text-slate-600 hover:text-primary-blue transition-colors px-2 py-1"
                onClick={() => setIsProfileOpen(false)}
              >
                Log In
              </Link>
              <Link
                to="/signup"
                className="text-[13px] font-bold bg-primary-blue text-white px-4 py-2 rounded-lg hover:bg-blue-700 hover:shadow-md transition-all active:scale-95"
                onClick={() => setIsProfileOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          ) : (
            <>
              <div className="hidden sm:block text-right pr-1">
                <p className="text-[13px] font-bold leading-none text-slate-900 tracking-tight">
                  {user.name || "Dr. Anonymous"}
                </p>
                <p className="text-[10px] text-slate-500 font-medium uppercase tracking-widest mt-1">
                  {user.specialty || "Medical Professional"}
                </p>
              </div>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="w-10 h-10 bg-slate-100 rounded-full border border-slate-200 flex items-center justify-center overflow-hidden hover:opacity-90 hover:shadow-md hover:scale-105 transition-all z-20 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:ring-offset-2"
              >
                <div className="w-full h-full bg-gradient-to-br from-primary-blue to-accent-cyan opacity-90" />
              </button>

              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-full mt-3 w-56 bg-white border border-slate-200 shadow-xl rounded-xl overflow-hidden py-2 z-50 text-left"
                  >
                    {[
                      { name: "My Portfolio", path: "/portfolio" },
                      { name: "Know About You", path: "/onboarding" },
                      { name: "Feedback", path: "/feedback" },
                      { name: "Security", path: "/security" },
                      { name: "Privacy", path: "/privacy" },
                    ].map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="block px-5 py-2.5 text-[13px] font-medium text-slate-600 hover:bg-slate-50 hover:text-primary-blue transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        {item.name}
                      </Link>
                    ))}
                    <div className="h-px bg-slate-100 my-1" />
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-5 py-2.5 text-[13px] font-bold text-red-600 hover:bg-red-50 transition-colors"
                    >
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
