import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  RotateCcw,
  Sparkles,
  Bot,
  User,
  Maximize2,
  Minimize2,
  Briefcase,
  Paperclip,
  Code,
  Award,
  ShoppingCart,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import SnakeLoader from "../ui/SnakeLoader";
import EvidenceCard from "./EvidenceCard";
import JobAnalysisCard from "./JobAnalysisCard";
import JobDescriptionAnalyzer from "./JobDescriptionAnalyzer";
import MarkdownRenderer from "./MarkdownRenderer";
import { sendChatMessage, sendJobAnalysis } from "../../utils/aiEngine";

// Recruiter suggested prompts matching design system
const SUGGESTED_PROMPTS = [
  {
    label: "AI & LLM Projects",
    query: "Tell me about Kaleem's AI and LLM projects.",
    icon: <Sparkles className="w-3 h-3 text-purple-600 dark:text-purple-400" />,
  },
  {
    label: "Backend Expertise",
    query: "What are Kaleem's backend development and database skills?",
    icon: <Code className="w-3 h-3 text-purple-600 dark:text-purple-400" />,
  },
  {
    label: "Shopii Project",
    query: "Tell me about his full-stack e-commerce project Shopii.",
    icon: <ShoppingCart className="w-3 h-3 text-purple-600 dark:text-purple-400" />,
  },
  {
    label: "Certifications",
    query: "Show me Kaleem's verified certifications.",
    icon: <Award className="w-3 h-3 text-purple-600 dark:text-purple-400" />,
  },
  {
    label: "Analyze Job Description",
    query: "Analyze a job description",
    isAction: true,
    icon: <Briefcase className="w-3 h-3 text-purple-600 dark:text-purple-400" />,
  },
];

// Concise, inviting initial greeting that does not overwhelm the viewport
const INITIAL_WELCOME = {
  id: "welcome-1",
  sender: "assistant",
  text: "Hi! I'm **Kaleem's AI Assistant**. I can answer questions about his technical skills, projects, certifications, or evaluate his fit for your job description.\n\nHow can I help you today?",
  evidence: [],
  timestamp: "Just now",
};

export default function AIChatPanel({
  isOpen = false,
  onClose = () => {},
}) {
  const [messages, setMessages] = useState([INITIAL_WELCOME]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loadingType, setLoadingType] = useState("chat"); // "chat" | "job-analysis"
  const [showJobAnalyzer, setShowJobAnalyzer] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showPromptsStrip, setShowPromptsStrip] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const conversationContainerRef = useRef(null);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);
  const isUserScrolledUp = useRef(false);
  const toastTimeoutRef = useRef(null);

  // Trigger non-intrusive toast alert
  const triggerToast = (msg) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(msg);
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2800);
  };

  // Detect manual scroll
  const handleScroll = () => {
    if (!conversationContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = conversationContainerRef.current;
    isUserScrolledUp.current = scrollHeight - (scrollTop + clientHeight) > 80;
  };

  // Auto-scroll
  const scrollToBottom = (force = false) => {
    if (force || !isUserScrolledUp.current) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom(true);
      if (window.innerWidth > 640) {
        setTimeout(() => textareaRef.current?.focus(), 250);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, showJobAnalyzer, showPromptsStrip]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Send message
  const handleSendMessage = async (textToSend) => {
    const query = (textToSend || inputValue).trim();
    if (!query || isLoading) return;

    if (
      query.toLowerCase() === "analyze a job description" ||
      query.toLowerCase() === "analyze job description" ||
      query.toLowerCase() === "is his profile a match for my job description?"
    ) {
      setInputValue("");
      setShowJobAnalyzer(true);
      isUserScrolledUp.current = false;
      triggerToast("Job Description Analyzer opened");
      return;
    }

    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: timeStr,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setShowPromptsStrip(false);
    setIsLoading(true);
    setLoadingType("chat");
    isUserScrolledUp.current = false;

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    try {
      const history = messages
        .filter((m) => m.text)
        .map((m) => ({ role: m.sender, content: m.text }));

      const response = await sendChatMessage(query, history);

      const assistantMessage = {
        id: `assistant-${Date.now()}`,
        sender: "assistant",
        text: response.text,
        evidence: response.evidence || [],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          sender: "assistant",
          isError: true,
          text: "I encountered an issue processing your request. Please try again or explore Kaleem's verified credentials in the sections above.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Job analyzer submission
  const handleAnalyzeJob = async (jobText) => {
    setShowJobAnalyzer(false);
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    const userMsg = {
      id: `user-job-${Date.now()}`,
      sender: "user",
      text: `[Job Description Analysis Request]:\n${jobText.slice(0, 160)}...`,
      timestamp: timeStr,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setLoadingType("job-analysis");
    isUserScrolledUp.current = false;

    try {
      const analysisResult = await sendJobAnalysis(jobText);

      const assistantMsg = {
        id: `assistant-job-${Date.now()}`,
        sender: "assistant",
        text: `Here is my detailed fit assessment comparing the job requirements against Kaleem's verified profile:`,
        jobAnalysis: analysisResult,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          sender: "assistant",
          isError: true,
          text: "Failed to analyze the job description. Please ensure it contains technical requirements and try again.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset conversation: Clears chat completely back to a fresh starter state
  const handleReset = () => {
    const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages([
      {
        ...INITIAL_WELCOME,
        timestamp: timeStr,
      },
    ]);
    setInputValue("");
    setShowJobAnalyzer(false);
    setShowPromptsStrip(false);
    setIsLoading(false);
    isUserScrolledUp.current = false;
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    if (conversationContainerRef.current) {
      conversationContainerRef.current.scrollTop = 0;
    }
    triggerToast("Chat conversation cleared.");
  };

  // Handle textarea keydowns
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Auto-grow textarea
  const handleInput = (e) => {
    setInputValue(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  if (!isOpen) return null;

  const isInitialState = messages.length === 1;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={`
          fixed
          z-[9999]
          bottom-3
          right-3
          sm:bottom-4
          sm:right-5
          flex
          flex-col
          rounded-2xl
          border
          border-neutral-200/90
          dark:border-[#262626]
          bg-white/98
          dark:bg-[#0e0e0e]/98
          backdrop-blur-xl
          shadow-2xl
          overflow-hidden
          transition-all
          duration-300
          font-['Inter',system-ui,-apple-system,sans-serif]
          ${
            isExpanded
              ? "w-[96vw] sm:w-[90vw] md:w-[940px] max-w-5xl h-[min(820px,calc(100dvh-2rem))]"
              : "w-[95vw] sm:w-[620px] md:w-[680px] max-w-2xl h-[min(620px,calc(100dvh-2.5rem))]"
          }
        `}
      >
        {/* ===================================================
            1. HEADER: Art-directed, compact & consistent
        =================================================== */}
        <header className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 bg-neutral-50/90 dark:bg-[#121212]/90 backdrop-blur-md border-b border-neutral-200/80 dark:border-[#262626] z-20 flex-shrink-0">
          <div className="flex items-center space-x-3 min-w-0">
            {/* Bot Avatar with Online Status Dot */}
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-sm flex-shrink-0">
              <Bot className="w-4.5 h-4.5 text-white" />
              {/* Online Green Dot */}
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white dark:border-[#121212] rounded-full" />
            </div>

            <div className="text-left min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-semibold text-sm sm:text-[15px] tracking-tight text-neutral-900 dark:text-neutral-100 truncate">
                  Kaleem's AI Assistant
                </h1>
                <span className="text-[9.5px] uppercase font-semibold tracking-wider bg-purple-500/10 text-purple-600 dark:text-purple-400 px-1.5 py-0.5 rounded-md border border-purple-500/20 flex-shrink-0">
                  PRO AI
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                Ask about skills, projects, certifications, or job fit.
              </p>
            </div>
          </div>

          {/* Header Action Controls */}
          <div className="flex items-center space-x-1 text-neutral-400 dark:text-neutral-400 flex-shrink-0 ml-2">
            <button
              type="button"
              id="clearBtn"
              onClick={handleReset}
              title="Reset Chat"
              aria-label="Reset Chat"
              className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-neutral-200/60 dark:hover:bg-[#1f1f1f] hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              type="button"
              id="maximizeBtn"
              onClick={() => {
                setIsExpanded(!isExpanded);
                triggerToast(isExpanded ? "Standard view restored" : "Expanded mode active");
              }}
              title={isExpanded ? "Restore standard size" : "Expand window"}
              aria-label={isExpanded ? "Restore standard size" : "Expand window"}
              className="w-8 h-8 rounded-lg hidden sm:flex items-center justify-center hover:bg-neutral-200/60 dark:hover:bg-[#1f1f1f] hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              id="closeBtn"
              onClick={onClose}
              title="Close Chat"
              aria-label="Close Chat"
              className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-rose-50 dark:hover:bg-rose-950/40 hover:text-rose-600 dark:hover:text-rose-400 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Notification Toast Alert Box */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="absolute top-16 right-4 z-50 bg-neutral-900 text-white dark:bg-[#1c1c1c] border border-purple-500/30 px-3.5 py-1.5 rounded-xl shadow-xl flex items-center space-x-2 text-xs font-medium backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===================================================
            2. CHAT FEED: Middle scrollable conversation area
        =================================================== */}
        <main
          id="chatFeed"
          ref={conversationContainerRef}
          onScroll={handleScroll}
          className="relative flex-1 min-h-0 overflow-y-auto px-4 sm:px-5 py-4 space-y-4 bg-neutral-50/50 dark:bg-[#0e0e0e] chat-feed-scroll"
        >
          {/* Subtle Timestamp Badge */}
          <div className="flex justify-center my-1">
            <span className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500 bg-neutral-200/50 dark:bg-[#161616] px-2.5 py-0.5 rounded-full border border-neutral-300/50 dark:border-[#222222]">
              Today
            </span>
          </div>

          {/* Render Messages */}
          {messages.map((message) => {
            const isUser = message.sender === "user";

            return (
              <div key={message.id} className="space-y-1">
                {isUser ? (
                  /* User Message Bubble */
                  <div className="flex items-start justify-end gap-2.5 ml-auto max-w-[85%] sm:max-w-xl">
                    <div className="space-y-1 text-right">
                      <div className="bg-purple-600 hover:bg-purple-700 text-white rounded-2xl rounded-tr-xs p-3.5 sm:p-4 text-[13.5px] sm:text-sm shadow-sm inline-block text-left whitespace-pre-wrap leading-relaxed">
                        {message.text}
                      </div>
                      <div className="text-[10px] text-neutral-400 dark:text-neutral-500 pr-1">
                        {message.timestamp}
                      </div>
                    </div>
                    <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-neutral-200 dark:bg-[#202020] text-neutral-600 dark:text-neutral-300 flex items-center justify-center mt-0.5 border border-neutral-300/60 dark:border-[#2a2a2a]">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  </div>
                ) : (
                  /* Assistant Message Bubble */
                  <div className="flex items-start gap-2.5 sm:gap-3 max-w-[88%] sm:max-w-2xl text-left">
                    <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-sm mt-0.5">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 space-y-1.5 min-w-0">
                      <div className="bg-white dark:bg-[#161616] border border-neutral-200/80 dark:border-[#262626] rounded-2xl rounded-tl-xs p-3.5 sm:p-4 text-[13.5px] sm:text-sm text-neutral-800 dark:text-neutral-200 shadow-sm space-y-3 leading-relaxed">
                        <MarkdownRenderer content={message.text} />

                        {/* Featured Project Cards Container */}
                        {message.evidence && message.evidence.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2.5 border-t border-neutral-200/80 dark:border-[#262626] mt-2">
                            {message.evidence.map((item, idx) => (
                              <EvidenceCard key={idx} item={item} />
                            ))}
                          </div>
                        )}

                        {/* Job Analysis Results Card */}
                        {message.jobAnalysis && (
                          <div className="pt-2">
                            <JobAnalysisCard analysis={message.jobAnalysis} />
                          </div>
                        )}
                      </div>
                      <div className="text-[10px] text-neutral-400 dark:text-neutral-500 pl-1">
                        {message.timestamp}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Quick Suggestion Pills on Starter State */}
          {isInitialState && (
            <div className="pt-1.5 pl-9 sm:pl-10 space-y-2 text-left">
              <span className="text-[11px] font-medium text-neutral-400 dark:text-neutral-500 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                Quick Prompts
              </span>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_PROMPTS.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      if (item.isAction) {
                        setShowJobAnalyzer(true);
                      } else {
                        handleSendMessage(item.query);
                      }
                    }}
                    className="text-xs bg-white hover:bg-neutral-100 text-neutral-700 hover:text-purple-700 border border-neutral-200 dark:bg-[#141414] dark:hover:bg-[#1c1c1c] dark:text-neutral-300 dark:hover:text-purple-300 dark:border-[#262626] hover:border-purple-500/40 px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer shadow-sm whitespace-nowrap"
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Suggested Prompts Toggle for Ongoing Conversation */}
          {!isInitialState && !isLoading && !showJobAnalyzer && (
            <div className="pt-1 text-left space-y-2 pl-9 sm:pl-10">
              <button
                type="button"
                onClick={() => setShowPromptsStrip(!showPromptsStrip)}
                className="inline-flex items-center space-x-1.5 text-xs font-medium text-neutral-500 hover:text-purple-600 dark:text-neutral-400 dark:hover:text-purple-300 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                <span>Suggested questions</span>
                {showPromptsStrip ? (
                  <ChevronUp className="w-3 h-3" />
                ) : (
                  <ChevronDown className="w-3 h-3" />
                )}
              </button>

              {showPromptsStrip && (
                <div className="flex flex-wrap gap-2 pt-1 animate-fadeIn">
                  {SUGGESTED_PROMPTS.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        if (item.isAction) {
                          setShowJobAnalyzer(true);
                        } else {
                          handleSendMessage(item.query);
                        }
                      }}
                      className="text-xs bg-white hover:bg-neutral-100 text-neutral-700 hover:text-purple-700 border border-neutral-200 dark:bg-[#141414] dark:hover:bg-[#1c1c1c] dark:text-neutral-300 dark:hover:text-purple-300 dark:border-[#262626] hover:border-purple-500/40 px-3 py-1.5 rounded-full transition-all flex items-center gap-1.5 cursor-pointer shadow-sm whitespace-nowrap"
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Job Analyzer Inline Form */}
          {showJobAnalyzer && (
            <JobDescriptionAnalyzer
              onAnalyze={handleAnalyzeJob}
              onCancel={() => setShowJobAnalyzer(false)}
              isAnalyzing={isLoading}
            />
          )}

          {/* Snake Loader animation during pending request */}
          {isLoading && (
            <div className="flex items-start gap-2.5 sm:gap-3 max-w-2xl py-1 text-left">
              <div className="flex-shrink-0 w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-sm mt-0.5">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-white dark:bg-[#161616] border border-neutral-200/80 dark:border-[#262626] rounded-2xl rounded-tl-xs p-3.5 sm:p-4 shadow-sm backdrop-blur-sm">
                <SnakeLoader
                  label={
                    loadingType === "job-analysis"
                      ? "Evaluating job description against Kaleem's verified qualifications…"
                      : "Kaleem's AI Assistant is thinking…"
                  }
                />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </main>

        {/* ===================================================
            3 & 4. INPUT COMPOSER: Refined, non-dominant border
        =================================================== */}
        <footer className="p-3 sm:p-3.5 bg-white dark:bg-[#101010] border-t border-neutral-200/80 dark:border-[#222222] flex-shrink-0">
          <form
            id="chatForm"
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="relative flex items-center rounded-xl bg-neutral-50 dark:bg-[#141414] border border-neutral-300/80 dark:border-[#262626] focus-within:border-purple-500/60 focus-within:ring-1 focus-within:ring-purple-500/20 transition-all"
          >
            {/* Input with clean resting border and restrained focus */}
            <textarea
              ref={textareaRef}
              id="userInput"
              value={inputValue}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              placeholder="Ask about Kaleem’s skills, projects, certifications, or job fit…"
              rows={1}
              maxLength={800}
              disabled={isLoading}
              className="w-full bg-transparent text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-500 text-[13.5px] sm:text-sm pl-3.5 pr-20 py-2.5 resize-none outline-none leading-relaxed min-h-[42px] max-h-28"
            />

            <div className="absolute right-2 flex items-center space-x-1">
              {/* Attachment / Job Description shortcut button */}
              <button
                type="button"
                onClick={() => {
                  setShowJobAnalyzer(true);
                  triggerToast("Opening Job Description Analyzer");
                }}
                disabled={isLoading}
                className="p-1.5 text-neutral-400 hover:text-purple-600 dark:hover:text-purple-400 hover:bg-neutral-200/60 dark:hover:bg-[#202020] rounded-lg transition-colors cursor-pointer disabled:opacity-40"
                title="Analyze a Job Description"
                aria-label="Analyze a Job Description"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              {/* Send button with purple accent */}
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="w-8 h-8 rounded-lg bg-purple-600 hover:bg-purple-700 dark:bg-purple-600 dark:hover:bg-purple-500 text-white flex items-center justify-center transition-all shadow-sm hover:shadow-purple-500/20 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                title="Send message"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

          {/* Sub-footer helper note */}
          <div className="text-center mt-2">
            <p className="text-[11px] text-neutral-400 dark:text-neutral-500 font-normal tracking-tight">
              Enter to send • Shift+Enter for new line • Grounded in verified portfolio facts
            </p>
          </div>
        </footer>
      </motion.div>
    </AnimatePresence>
  );
}
