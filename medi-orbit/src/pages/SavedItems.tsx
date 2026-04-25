import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Bookmark, Clock, Trash2, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function SavedItems() {
  const navigate = useNavigate();
  const [savedItems, setSavedItems] = useState<any[]>([]);

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("savedArticles") || "[]");
    setSavedItems(items);
  }, []);

  const handleDelete = (index: number) => {
    const newItems = [...savedItems];
    newItems.splice(index, 1);
    setSavedItems(newItems);
    localStorage.setItem("savedArticles", JSON.stringify(newItems));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 space-y-10">
      <div className="space-y-3 pb-4 border-b border-slate-200">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Saved Items
        </h1>
        <p className="text-sm text-slate-500">
          Your curated medical intelligence library.
        </p>
      </div>

      {savedItems.length === 0 ? (
        <div className="text-center py-20 bg-slate-50 border border-slate-200 rounded-xl space-y-4">
          <Bookmark size={40} className="text-slate-300 mx-auto" />
          <h2 className="text-xl font-bold text-slate-700">
            No items saved yet
          </h2>
          <p className="text-slate-500">
            Save clinical updates to view them here.
          </p>
          <button
            onClick={() => navigate("/updates")}
            className="mt-4 px-6 py-2 bg-primary-blue text-white font-bold rounded hover:bg-blue-700 transition"
          >
            Browse Updates
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedItems.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm space-y-5 relative group transition-all hover:shadow-md hover:border-slate-300 flex flex-col"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider rounded-md">
                  {item.cat || "Article"}
                </span>
                <div className="flex items-center space-x-1.5 text-slate-400">
                  <Clock size={12} />
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    {item.date}
                  </span>
                </div>
              </div>

              <div className="flex-grow space-y-3">
                <h3 className="text-base font-semibold text-slate-900 group-hover:text-primary-blue transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  Saved from MEDI-ORBIT Clinical Intelligence Database.
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <button
                  onClick={() =>
                    navigate(item.id ? `/updates/${item.id}` : "#")
                  }
                  className="flex items-center gap-1.5 text-[11px] font-bold text-primary-blue uppercase tracking-wider group-hover:underline"
                >
                  Read Article <ArrowRight size={14} />
                </button>
                <button
                  onClick={() => handleDelete(i)}
                  className="text-slate-300 hover:text-red-500 transition-colors p-1.5 rounded-md hover:bg-red-50"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
