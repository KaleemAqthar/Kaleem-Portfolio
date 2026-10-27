import React, { useState } from "react";
import { motion } from "framer-motion";
import AIRobotGraphic from "./AIRobotGraphic";
import RotatingRobotGreeting from "./RotatingRobotGreeting";
import AIChatPanel from "./AIChatPanel";
import "./chat-widget.css";

/**
 * FloatingAIRobot.jsx
 * Premium floating AI assistant widget anchored to the bottom-right corner.
 * Connects the animated robot character, rotating speech bubble greetings,
 * and the expandable recruiter chat panel.
 */

export default function FloatingAIRobot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="ai-chat-widget">
      {/* Floating Widget Container in Bottom-Right */}
      <aside
        className={`
          fixed
          z-40
          bottom-20
          right-3
          sm:bottom-6
          sm:right-6
          flex
          items-center
          gap-2.5
          transition-all
          duration-200
          ${isOpen ? "opacity-0 pointer-events-none scale-90" : "opacity-100 pointer-events-auto scale-100"}
        `}
        aria-label="Kaleem's AI Assistant Widget"
      >
        {/* Rotating Greeting Bubble (Left of Robot) */}
        <div className="hidden xs:block sm:block">
          <RotatingRobotGreeting
            isOpen={isOpen}
            onClick={() => setIsOpen(true)}
          />
        </div>

        {/* Floating Robot Interactive Trigger Button */}
        <motion.button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className="
            launcher-btn
            relative
            group
            cursor-pointer
            p-1.5
            rounded-full
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-white
            focus-visible:ring-offset-2
            focus-visible:ring-offset-neutral-900
            transition-shadow
            duration-300
          "
          aria-label={isOpen ? "Close Kaleem's AI Assistant" : "Open Kaleem's AI Assistant"}
          aria-expanded={isOpen}
        >
          {/* Robot Vector Character */}
          <AIRobotGraphic
            size={72}
            isHovered={isHovered}
            showGlow={true}
          />

          {/* Active Status Beacon */}
          <span className="absolute bottom-2 right-2 flex h-3.5 w-3.5">
            <span className="beacon-ping animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" />
            <span className="beacon-dot relative inline-flex rounded-full h-3.5 w-3.5 border-2" />
          </span>
        </motion.button>
      </aside>

      {/* Recruiter-Focused AI Chat Panel */}
      <AIChatPanel
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </div>
  );
}
