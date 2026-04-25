import React, { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Send, Zap, BookOpen, Clock, Activity, Mic, AlertCircle } from "lucide-react";
import { aiService } from "../services/aiService";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

export default function AITutor() {
  const location = useLocation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Good morning, Doctor. I am your MEDI-ORBIT AI Tutor. How can I assist your clinical intelligence journey today?",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const initializedPrompt = useRef<boolean>(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
        if (input === "Listening...") setInput("");
      };

      recognition.onend = () => {
        setIsListening(false);
        if (input === "Listening...") setInput(""); // reset if ended without result
      };

      recognitionRef.current = recognition;
    }
  }, []);

  useEffect(() => {
    if (location.state?.initialPrompt && !initializedPrompt.current) {
      initializedPrompt.current = true;
      handleSend(location.state.initialPrompt);
    }
  }, [location.state]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text?: string) => {
    const messageText = text || input;
    if (!messageText.trim() || isLoading) return;

    if (isListening) setIsListening(false);

    const userMessage: Message = {
      role: "user",
      content: messageText,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    if (messageText.toLowerCase().includes("quiz")) {
      try {
        const perf = JSON.parse(localStorage.getItem("userPerformance") || "{}");
        perf.quizzesTaken = (perf.quizzesTaken || 0) + 1;
        // Keep avg accuracy at a generic 80-95% for now if not set
        if (!perf.avgAccuracy) perf.avgAccuracy = Math.floor(Math.random() * 15) + 80;
        localStorage.setItem("userPerformance", JSON.stringify(perf));
      } catch(e) {}
    }

    try {
      const response = await aiService.generateChatResponse(messageText);
      const assistantMessage: Message = {
        role: "assistant",
        content:
          response ||
          "I apologize, but I am unable to process that request at the moment.",
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleVoiceMode = () => {
    if (!isListening) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
          setIsListening(true);
          setInput("Listening...");
        } catch (e) {
          console.error(e);
        }
      } else {
        alert("Speech recognition is not supported in this browser.");
      }
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      setInput("");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 h-[calc(100vh-64px)] flex gap-8">
      {/* Left sidebar - history */}
      <div className="hidden lg:flex w-64 flex-col gap-4">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider px-2">
          Clinical History
        </h3>
        <div className="flex-grow space-y-2 overflow-y-auto pr-2">
          {[1, 2, 3].map((i) => (
            <button
              key={i}
              className="w-full text-left p-3 rounded-lg hover:bg-white text-[13px] font-medium text-slate-600 hover:text-primary-blue transition-colors border border-transparent hover:border-slate-200 shadow-sm hover:shadow-md"
            >
              Recent guidelines for Heart Failure management...
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-grow flex flex-col bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div
          ref={scrollRef}
          className="flex-grow overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-lg shadow-sm ${
                  m.role === "user"
                    ? "bg-primary-blue text-white rounded-tr-none"
                    : "bg-slate-50 text-slate-800 border border-slate-200 rounded-tl-none markdown-body"
                }`}
              >
                <p className="text-sm whitespace-pre-wrap leading-relaxed">
                  {m.content}
                </p>
                <span className="block mt-2 text-[10px] opacity-60 font-medium">
                  {new Date(m.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-50 p-4 rounded-lg rounded-tl-none border border-slate-200 flex space-x-2">
                <div className="w-1.5 h-1.5 bg-primary-blue/40 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-primary-blue/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-primary-blue/40 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50/50">
          <div className="relative flex items-center gap-2">
            <button
              onClick={toggleVoiceMode}
              className={`p-3 rounded-lg border transition-all ${
                isListening 
                  ? "bg-red-50 text-red-500 border-red-200 animate-pulse" 
                  : "bg-white text-slate-400 border-slate-300 hover:text-primary-blue hover:border-primary-blue"
              }`}
              title="Voice Mode"
            >
              <Mic size={18} />
            </button>
            <div className="relative flex-grow">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="w-full pl-4 pr-12 py-3 bg-white border border-slate-300 rounded-lg shadow-sm focus:ring-1 focus:ring-primary-blue focus:border-primary-blue outline-none transition-all text-sm"
                placeholder="Ask about clinical guidelines, drugs, or trial outcomes..."
                disabled={isListening}
              />
              <button
                onClick={() => handleSend()}
                className="absolute right-2 top-[50%] -translate-y-1/2 p-2 bg-primary-blue text-white rounded-md hover:bg-blue-700 transition-colors"
                disabled={isLoading || isListening}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - quick prompts */}
      <div className="hidden xl:flex w-72 flex-col gap-6">
        <div className="bg-primary-blue rounded-xl p-6 text-white flex flex-col relative overflow-hidden shrink-0">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-white/20 rounded flex items-center justify-center">
                <Zap size={14} />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest opacity-80">
                AI Medical Tutor
              </span>
            </div>
            <h4 className="text-lg font-bold mb-3 leading-snug">
              Ask about current research or complex case reasoning.
            </h4>
            <div className="bg-white/10 rounded-lg p-3 text-[13px] border border-white/10 mb-4">
              "Explain the pathophysiology of Takotsubo Cardiomyopathy in the
              context of catecholamine excess..."
            </div>
          </div>
          {/* Decorative Orbit */}
          <div className="absolute -bottom-10 -right-10 w-48 h-48 border-[20px] border-white/5 rounded-full pointer-events-none" />
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Dedicated Tools
          </h3>
          {[
            { title: "Clinical Shadowing", path: "/shadowing", icon: Activity },
            { title: "Guideline Delta Engine", path: "/guideline-delta", icon: Zap },
            { title: "Medical Whiteboard", path: "/whiteboard", icon: BookOpen },
            { title: "Mistake Detector", path: "/mistake-detector", icon: AlertCircle }
          ].map((tool) => (
             <button
              key={tool.title}
              onClick={() => navigate(tool.path)}
              className="flex items-center gap-3 p-3 bg-white border border-slate-200 rounded-lg text-left text-sm font-medium text-slate-700 hover:border-primary-blue hover:text-primary-blue hover:shadow-sm transition-all group"
            >
              <div className="w-8 h-8 rounded shrink-0 bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-primary-blue transition-colors">
                <tool.icon size={18} />
              </div>
              <span className="flex-grow">{tool.title}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
