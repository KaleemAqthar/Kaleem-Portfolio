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
import { sendChatMessageStream, sendChatMessage, sendJobAnalysis } from "../../utils/aiEngine";

// Requested Quick-Reply Pills: Projects, Tech Stack, Experience, Job Fit Analysis, Download Resume
const QUICK_REPLY_PILLS = [
  {
    label: "Projects",
    query: "Tell me about your projects and what you've built.",
    icon: <Briefcase className="w-3 h-3" />,
  },
  {
    label: "Tech Stack",
    query: "What is your tech stack and technical skills?",
    icon: <Code className="w-3 h-3" />,
  },
  {
    label: "Experience",
    query: "Tell me about your work experience and training.",
    icon: <Award className="w-3 h-3" />,
  },
  {
    label: "Job Fit Analysis",
    query: "Analyze a job description",
    isAction: true,
    icon: <Sparkles className="w-3 h-3" />,
  },
  {
    label: "Download Resume",
    query: "Where can I download Kaleem's resume?",
    icon: <Paperclip className="w-3 h-3" />,
  },
];

const SUGGESTED_PROMPTS = QUICK_REPLY_PILLS;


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
  const [showScrollBottom, setShowScrollBottom] = useState(false);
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

  // Detect manual scroll and update scroll-to-bottom visibility
  const handleScroll = () => {
    if (!conversationContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = conversationContainerRef.current;
    const distanceToBottom = scrollHeight - (scrollTop + clientHeight);
    const scrolledUp = distanceToBottom > 80;
    isUserScrolledUp.current = scrolledUp;
    setShowScrollBottom(scrolledUp);
  };

  // Auto-scroll helper
  const scrollToBottom = (force = false) => {
    if (!conversationContainerRef.current) return;
    if (force || !isUserScrolledUp.current) {
      if (force) {
        isUserScrolledUp.current = false;
        setShowScrollBottom(false);
      }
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
    // Only auto-scroll if user is already near bottom (not scrolled up)
    if (!isUserScrolledUp.current) {
      scrollToBottom(false);
    }
  }, [messages, isLoading, showJobAnalyzer]);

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

  // Send message with real-time SSE streaming from /api/chat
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
      setShowScrollBottom(false);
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

    const assistantMsgId = `assistant-${Date.now()}`;
    const assistantPlaceholder = {
      id: assistantMsgId,
      sender: "assistant",
      text: "",
      isStreaming: true,
      timestamp: timeStr,
    };

    setMessages((prev) => [...prev, userMessage, assistantPlaceholder]);
    setInputValue("");
    setShowPromptsStrip(false);
    setIsLoading(true);
    setLoadingType("chat");
    isUserScrolledUp.current = false;
    setShowScrollBottom(false);
    setTimeout(() => scrollToBottom(true), 50);

    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    try {
      // Send the last ~10 messages as history
      const history = messages
        .filter((m) => m.text && !m.isError && m.id !== "welcome-1")
        .slice(-10)
        .map((m) => ({ role: m.sender, content: m.text }));

      let accumulated = "";
      const result = await sendChatMessageStream(query, history, (streamedText) => {
        accumulated = streamedText;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsgId ? { ...m, text: streamedText } : m
          )
        );
        if (!isUserScrolledUp.current) {
          scrollToBottom(false);
        }
      });

      const finalText = result?.text || accumulated;
      const isGreeting =
        /^(hi|hello|hey|greetings|good\s*(morning|afternoon|evening))/i.test(query) ||
        (finalText &&
          (finalText.includes("Structured Overview") ||
            finalText.includes("Key Skills") ||
            finalText.includes("Featured Projects")));

      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                text: finalText,
                isStreaming: false,
                isGreetingOverview: isGreeting,
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              }
            : m
        )
      );
    } catch (err) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsgId
            ? {
                ...m,
                isError: true,
                isStreaming: false,
                text: "I encountered an issue processing your request. Please try again or explore Kaleem's verified credentials in the sections above.",
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
              }
            : m
        )
      );
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        if (!isUserScrolledUp.current) {
          scrollToBottom(false);
        }
      }, 60);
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
    setShowScrollBottom(false);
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
          chat-window
          ${isExpanded ? "is-expanded" : ""}
          fixed
          z-[9999]
          bottom-3
          right-3
          sm:bottom-4
          sm:right-5
          flex
          flex-col
          overflow-hidden
          transition-all
          duration-300
          ${
            isExpanded
              ? "w-[96vw] sm:w-[90vw] md:w-[940px] max-w-5xl h-[min(820px,90vh)]"
              : "w-[95vw] sm:w-[620px] md:w-[680px] max-w-2xl h-[min(640px,80vh)]"
          }
        `}
        style={{
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* ===================================================
            1. HEADER: Art-directed, compact & consistent (Fixed: flex: 0 0 auto)
        =================================================== */}
        <header className="chat-header flex items-center justify-between px-4 sm:px-5 py-3 sm:py-3.5 z-20 flex-shrink-0">
          <div className="flex items-center space-x-3 min-w-0">
            {/* Bot Avatar with Online Status Dot */}
            <div className="header-bot-tile relative flex items-center justify-center w-9 h-9 flex-shrink-0">
              <Bot className="w-4.5 h-4.5" />
              {/* Online Green Dot */}
              <span className="header-status-dot absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2" />
            </div>

            <div className="text-left min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="header-title font-semibold text-sm sm:text-[15px] tracking-tight truncate">
                  Kaleem's AI Assistant
                </h1>
                <span className="header-pro-badge flex-shrink-0">
                  PRO AI
                </span>
              </div>
              <p className="header-subtitle text-xs truncate mt-0.5">
                Ask about skills, projects, certifications, or job fit.
              </p>
            </div>
          </div>

          {/* Header Action Controls */}
          <div className="flex items-center space-x-1 flex-shrink-0 ml-2">
            <button
              type="button"
              id="clearBtn"
              onClick={handleReset}
              title="Reset Chat"
              aria-label="Reset Chat"
              className="header-icon-btn w-8 h-8 transition-colors cursor-pointer"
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
              className="header-icon-btn w-8 h-8 hidden sm:flex transition-colors cursor-pointer"
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button
              type="button"
              id="closeBtn"
              onClick={onClose}
              title="Close Chat"
              aria-label="Close Chat"
              className="header-icon-btn header-close-btn w-8 h-8 transition-colors cursor-pointer"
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
              className="chat-toast absolute top-16 right-4 z-50 px-3.5 py-1.5 rounded-xl shadow-xl flex items-center space-x-2 text-xs font-medium backdrop-blur-md"
            >
              <Sparkles className="toast-icon w-3.5 h-3.5 flex-shrink-0" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===================================================
            2. CHAT FEED: Middle scrollable conversation area
               (flex: 1 1 auto; min-height: 0; overflow-y: auto)
        =================================================== */}
        <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
          <main
            id="chatFeed"
            ref={conversationContainerRef}
            onScroll={handleScroll}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            tabIndex={0}
            data-lenis-prevent="true"
            data-scroll-prevent="true"
            aria-label="Conversation messages feed"
            className="chat-feed relative flex-1 min-h-0 overflow-y-auto px-4 sm:px-5 py-4 space-y-4 chat-feed-scroll outline-none"
            style={{
              flex: "1 1 auto",
              minHeight: 0,
              overflowY: "auto",
              overscrollBehavior: "contain",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {/* Subtle Timestamp Badge */}
            <div className="flex justify-center my-1">
              <span className="feed-date-badge">
                Today
              </span>
            </div>

            {/* Render Messages */}
            {messages.map((message) => {
              const isUser = message.sender === "user";

              return (
                <div key={message.id} className="message-row space-y-1">
                  {isUser ? (
                    /* User Message Bubble */
                    <div className="flex items-start justify-end gap-2.5 ml-auto max-w-[85%] sm:max-w-xl">
                      <div className="space-y-1 text-right">
                        <div className="user-bubble inline-block text-left whitespace-pre-wrap">
                          {message.text}
                        </div>
                        <div className="msg-timestamp pr-1">
                          {message.timestamp}
                        </div>
                      </div>
                      <div className="user-avatar flex-shrink-0 w-7 h-7 flex items-center justify-center mt-0.5">
                        <User className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  ) : (
                    /* Assistant Message Bubble */
                    <div className="flex items-start gap-2.5 sm:gap-3 max-w-[88%] sm:max-w-2xl text-left">
                      <div className="bot-avatar flex-shrink-0 w-7 h-7 flex items-center justify-center mt-0.5">
                        <Bot className="w-4 h-4" />
                      </div>
                      <div className="flex-1 space-y-1.5 min-w-0">
                        <div className="bot-bubble space-y-3">
                          {message.isStreaming && !message.text ? (
                            <div className="typing-indicator" aria-label="Thinking...">
                              <span className="typing-dot" />
                              <span className="typing-dot" />
                              <span className="typing-dot" />
                            </div>
                          ) : (
                            <MarkdownRenderer content={message.text} />
                          )}

                          {/* Quick-reply pills after greeting overview */}
                          {!message.isStreaming && (message.isGreetingOverview || message.id === "welcome-1") && (
                            <div className="greeting-quick-pills">
                              {QUICK_REPLY_PILLS.map((pill, pIdx) => (
                                <button
                                  key={pIdx}
                                  type="button"
                                  onClick={() => {
                                    if (pill.isAction) {
                                      setShowJobAnalyzer(true);
                                    } else {
                                      handleSendMessage(pill.query);
                                    }
                                  }}
                                  className="quick-reply-pill"
                                >
                                  {pill.icon}
                                  <span>{pill.label}</span>
                                </button>
                              ))}
                            </div>
                          )}

                          {/* Featured Project Cards Container */}
                          {message.evidence && message.evidence.length > 0 && (
                            <div className="evidence-grid grid grid-cols-1 sm:grid-cols-2 pt-2.5 border-t evidence-divider mt-2">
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
                        <div className="msg-timestamp pl-1">
                          {message.timestamp}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Job Analyzer Inline Form */}
            {showJobAnalyzer && (
              <JobDescriptionAnalyzer
                onAnalyze={handleAnalyzeJob}
                onCancel={() => setShowJobAnalyzer(false)}
                isAnalyzing={isLoading}
              />
            )}

            {/* Snake Loader animation during pending job-analysis request */}
            {isLoading && loadingType === "job-analysis" && (
              <div className="flex items-start gap-2.5 sm:gap-3 max-w-2xl py-1 text-left">
                <div className="bot-avatar flex-shrink-0 w-7 h-7 flex items-center justify-center mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bot-bubble backdrop-blur-sm">
                  <SnakeLoader
                    label="Evaluating job description against Kaleem's verified qualifications…"
                  />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </main>

          {/* 36px Circular "Scroll to Bottom" Pill Button */}
          <AnimatePresence>
            {showScrollBottom && (
              <motion.button
                type="button"
                id="scrollToBottomBtn"
                initial={{ opacity: 0, scale: 0.8, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 8 }}
                transition={{ duration: 0.15 }}
                onClick={() => scrollToBottom(true)}
                title="Scroll to latest message"
                aria-label="Scroll to bottom"
                className="scroll-to-bottom-btn"
              >
                <ChevronDown className="w-4.5 h-4.5" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* ===================================================
            2.5 SUGGESTED QUESTIONS ROW (Fixed: flex: 0 0 auto)
        =================================================== */}
        {!isLoading && !showJobAnalyzer && (
          <div className="suggested-questions-row flex-shrink-0">
            {isInitialState ? (
              <div className="space-y-1.5 text-left">
                <span className="prompts-label text-[11px] font-medium uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  Quick Prompts
                </span>
                <div className="prompts-grid flex items-center gap-2 overflow-x-auto py-0.5" style={{ scrollbarWidth: "none" }}>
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
                      className="prompt-pill flex-shrink-0"
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-1.5 text-left">
                <button
                  type="button"
                  onClick={() => setShowPromptsStrip(!showPromptsStrip)}
                  className="prompts-toggle-btn inline-flex items-center space-x-1.5 text-xs font-medium transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Suggested questions</span>
                  {showPromptsStrip ? (
                    <ChevronDown className="w-3 h-3" />
                  ) : (
                    <ChevronUp className="w-3 h-3" />
                  )}
                </button>

                {showPromptsStrip && (
                  <div className="prompts-grid flex items-center gap-2 overflow-x-auto pt-1 pb-0.5 animate-fadeIn" style={{ scrollbarWidth: "none" }}>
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
                        className="prompt-pill flex-shrink-0"
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ===================================================
            3 & 4. INPUT COMPOSER (Fixed: flex: 0 0 auto)
        =================================================== */}
        <footer className="chat-footer flex-shrink-0">
          <form
            id="chatForm"
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="input-container"
          >
            {/* Textarea */}
            <textarea
              ref={textareaRef}
              id="userInput"
              value={inputValue}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              placeholder="Ask about Kaleem's skills, projects, certifications, or job fit…"
              rows={1}
              maxLength={800}
              disabled={isLoading}
              className="input-textarea"
            />

            <div className="flex items-center space-x-1 pr-1">
              {/* Attachment / Job Description shortcut button */}
              <button
                type="button"
                onClick={() => {
                  setShowJobAnalyzer(true);
                  triggerToast("Opening Job Description Analyzer");
                }}
                disabled={isLoading}
                className="input-attach-btn disabled:opacity-40"
                title="Analyze a Job Description"
                aria-label="Analyze a Job Description"
              >
                <Paperclip className="w-4 h-4" />
              </button>

              {/* Send button */}
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="input-send-btn"
                title="Send message"
                aria-label="Send message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>

          {/* Sub-footer helper note */}
          <div className="text-center mt-2">
            <p className="footer-hint">
              Enter to send • Shift+Enter for new line • Grounded in verified portfolio facts
            </p>
          </div>
        </footer>
      </motion.div>
    </AnimatePresence>
  );
}
