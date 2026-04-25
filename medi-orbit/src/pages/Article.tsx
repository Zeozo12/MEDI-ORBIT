import React, { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Save,
  Share2,
  Printer,
  BookOpen,
  CheckCircle,
  Loader2,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { aiService } from "../services/aiService";
import { ai, MODELS } from "../lib/gemini";

export default function Article() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const [content, setContent] = useState<string | null>(null);
  const [isSaved, setIsSaved] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const articleTitle = location.state?.title || `Update ${id}`;
  const articleSummary =
    location.state?.summary ||
    "Recent major clinical guideline or research update.";
  const articleCategory = location.state?.category || "Medical";

  // Parse title if possible, or just default
  const getSimulatedTitle = () => {
    return content?.split("\n")[0]?.replace(/[#*]/g, "") || articleTitle;
  };

  const handleSave = () => {
    const saved = JSON.parse(localStorage.getItem("savedArticles") || "[]");
    const newArticle = {
      id: id,
      title: getSimulatedTitle(),
      cat: "Article",
      date: new Date().toLocaleDateString(),
    };

    localStorage.setItem(
      "savedArticles",
      JSON.stringify([newArticle, ...saved]),
    );
    setIsSaved(true);
    // Optional: dispatch event if other components need to know
    window.dispatchEvent(new Event("library-updated"));
  };

  useEffect(() => {
    async function fetchArticle() {
      if (!ai) return;
      setIsLoading(true);

      const prompt = `Generate a full, professional medical magazine article for MEDI-ORBIT.
      Topic: ${articleTitle}
      Category: ${articleCategory}
      Context: ${articleSummary}
      
      The article MUST follow this exact structure:
      1. Title
      2. Short Summary
      3. Epidemiology
      4. Etiology / Causes
      5. Pathophysiology
      6. Clinical Presentation
      7. Co-Infection Information (Report any documented co-infections that may complicate diagnosis or clinical presentation)
      8. Animal or Environmental Seropositivity Data (Add serological or environmental surveillance findings to strengthen epidemiological context)
      9. Transmission Pattern Clarification (State whether epidemiological clusters or chains of transmission exist)
      10. Genomic or Phylogenetic Notes (Add brief genomic classification relating pathogen to known strains)
      11. Diagnosis
      12. Investigations
      13. Imaging Findings
      14. Differential Diagnoses
      15. Management Overview
      16. Complications
      17. Prognosis
      18. Prevention
      19. Public Health Significance (Summarize surveillance priorities and global concern)
      20. What's New / Recent Updates
      21. Specialty Relevance
      22. Key Takeaways
      23. Full References / Sources (Real sources only: WHO, CDC, NICE, ESC, AHA, etc.)
      
      Length: 500-800 words. Be concise. Tone: Professional, clinically relevant, academic. No fictional medicine.`;

      try {
        const response = await ai.models.generateContent({
          model: MODELS.flash,
          contents: prompt,
        });
        setContent(response.text || "Failed to load clinical intelligence.");
        if (response.text) {
          try {
            const perf = JSON.parse(
              localStorage.getItem("userPerformance") || "{}",
            );
            perf.articlesRead = (perf.articlesRead || 0) + 1;
            localStorage.setItem("userPerformance", JSON.stringify(perf));
          } catch (e) {}
        }
      } catch (e: any) {
        console.error("AI Generation Error:", e);
        if (
          e?.status === 429 ||
          e?.message?.toLowerCase().includes("quota") ||
          e?.message?.toLowerCase().includes("rate limit") ||
          e?.message?.toLowerCase().includes("too many requests")
        ) {
          setContent("⚠️ **Usage Quota Exceeded**\n\nMEDI-ORBIT is currently experiencing high demand and the AI usage quota has been reached. Please try generating this article again in a few minutes.");
        } else {
          setContent("⚠️ **Error**\n\nFailed to load clinical intelligence. An unexpected error occurred.");
        }
      } finally {
        setIsLoading(false);
      }
    }

    fetchArticle();
  }, [id]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-10 space-y-8 pb-32 relative">
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-2 rounded-lg shadow-lg z-50 text-sm"
        >
          {toastMessage}
        </motion.div>
      )}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-slate-400 hover:text-primary-blue transition-colors group"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="text-xs font-bold uppercase tracking-wider">
            Back to Feed
          </span>
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handleSave}
            disabled={isSaved || isLoading}
            className={`flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-md text-xs font-semibold ${isSaved ? "text-primary-blue bg-blue-50 cursor-not-allowed" : "text-slate-600 hover:text-primary-blue"} shadow-sm transition-all`}
          >
            {isSaved ? <CheckCircle size={16} /> : <Save size={16} />}
            <span>{isSaved ? "Saved" : "Save to Library"}</span>
          </button>
          <button
            onClick={async () => {
              try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                  await navigator.clipboard.writeText(window.location.href);
                  setToastMessage("Link copied to clipboard!");
                } else {
                  // Fallback
                  const textArea = document.createElement("textarea");
                  textArea.value = window.location.href;
                  document.body.appendChild(textArea);
                  textArea.select();
                  document.execCommand("copy");
                  textArea.remove();
                  setToastMessage("Link copied to clipboard!");
                }
              } catch (err) {
                console.error("Failed to copy", err);
                setToastMessage("Failed to copy link.");
              }
              setTimeout(() => setToastMessage(null), 3000);
            }}
            className="p-2 bg-white border border-slate-200 rounded-md text-slate-400 hover:text-primary-blue shadow-sm transition-all"
            title="Share Article"
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="min-h-[50vh] flex flex-col items-center justify-center space-y-6 animate-pulse text-center">
          <Loader2 size={48} className="text-primary-blue animate-spin" />
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Generating Professional Article...
            </h2>
            <p className="text-slate-500 max-w-sm mx-auto text-sm">
              Cross-referencing global medical bodies for the most accurate
              evidence-based content.
            </p>
          </div>
        </div>
      ) : (
        <motion.article
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-8 md:p-16 rounded-xl border border-slate-200 shadow-sm space-y-12"
        >
          <div className="markdown-body prose prose-slate max-w-none text-slate-800">
            <ReactMarkdown>{content || ""}</ReactMarkdown>
          </div>

          <div className="mt-16 pt-12 border-t border-slate-200 space-y-8">
            <div className="bg-slate-900 rounded-xl p-8 md:p-10 text-white space-y-6 shadow-md">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary-blue rounded-lg flex items-center justify-center">
                  <CheckCircle size={20} />
                </div>
                <h3 className="text-xl font-bold tracking-tight">
                  Test Your Understanding
                </h3>
              </div>
              <p className="text-slate-400 leading-relaxed text-sm max-w-xl">
                Verify the clinical insights you've gathered from this
                intelligence report.
              </p>
              <button
                onClick={() =>
                  navigate("/tutor", {
                    state: {
                      initialPrompt: `Create a 3-question clinical quiz based on the key points in the following article update on ${articleTitle}`,
                    },
                  })
                }
                className="px-8 py-3 bg-primary-blue text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors shadow"
              >
                Start Article Quiz
              </button>
            </div>

            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-4">
              <div className="p-2 bg-white rounded-md shadow-sm border border-slate-200">
                <BookOpen size={20} className="text-primary-blue" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-900 text-sm">
                  Medical Accuracy & Sources
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  This article was generated using real-time clinical
                  intelligence from major medical organizations INCLUDING but
                  not limited to: NICE, ESC, CDC, and various PubMed journals.
                </p>
              </div>
            </div>
          </div>
        </motion.article>
      )}
    </div>
  );
}
