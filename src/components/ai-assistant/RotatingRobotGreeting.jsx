import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

/**
 * RotatingRobotGreeting.jsx
 * Elegant speech bubble near the floating AI robot.
 * Cycles through 10 recruiter-focused starter greetings every 4 seconds.
 * Pauses on hover, focus, or when the chat panel is opened.
 * Harmonized with both Light and Dark themes.
 */

const GREETINGS = [
  "Hi! Meet Kaleem's AI Assistant.",
  "Want to explore Kaleem's projects?",
  "Ask me about Kaleem's skills.",
  "Curious about my AI projects?",
  "Want to see my certificates?",
  "Have a job description? Let's analyze it.",
  "Looking for a Python developer?",
  "Let's explore how I can contribute.",
  "Chat with Kaleem's AI Assistant.",
  "Discover my experience and achievements.",
];

export default function RotatingRobotGreeting({
  isOpen = false,
  onClick = () => {},
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    // If chat is open or user is hovering/focusing, pause rotation
    if (isOpen || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % GREETINGS.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isOpen, isPaused]);

  // If the chat panel is open, hide the floating speech bubble cleanly
  if (isOpen) return null;

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onClick={onClick}
      className="cursor-pointer select-none"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label="Click to open Kaleem's AI Assistant chat"
    >
      <div className="relative flex items-center">
        {/* Animated Speech Bubble */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="
              relative
              max-w-[210px]
              sm:max-w-[250px]
              rounded-2xl
              border
              border-purple-500/25
              dark:border-purple-500/30
              bg-white/95
              dark:bg-[#111827]/95
              px-3.5
              py-2
              text-xs
              sm:text-[13px]
              font-medium
              leading-snug
              text-neutral-800
              dark:text-gray-200
              shadow-lg
              dark:shadow-[0_8px_25px_rgba(0,0,0,0.5)]
              backdrop-blur-md
              hover:border-purple-500/60
              transition-colors
              duration-200
            "
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 flex-shrink-0 animate-pulse" />
              <span className="truncate">{GREETINGS[currentIndex]}</span>
            </div>

            {/* Speech bubble pointer / triangle pointing towards the robot on the right */}
            <div
              className="
                absolute
                -right-1.5
                top-1/2
                -translate-y-1/2
                w-2.5
                h-2.5
                rotate-45
                border-r
                border-t
                border-purple-500/25
                dark:border-purple-500/30
                bg-white
                dark:bg-[#111827]
              "
              aria-hidden="true"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
