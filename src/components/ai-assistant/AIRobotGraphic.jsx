import React from "react";
import { motion } from "framer-motion";

/**
 * AIRobotGraphic.jsx
 * Faithful reproduction of the reference AI robot from:
 * "Friendly AI robot with pixelated smile floating.mp4"
 * Features:
 * - Pixelated smiling face with square pixel eyes
 * - Top antenna with lime green beacon
 * - Floating detached robotic arms
 * - Arc reactor glowing chest core
 * - Smooth hovering & floating animation loop
 * - Clean transparent vector graphics (no watermark, works on both dark & light modes)
 */

export default function AIRobotGraphic({
  size = 96, // width in pixels
  isHovered = false,
  className = "",
  showGlow = true,
}) {
  const height = Math.round(size * 1.15);

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height }}
      aria-hidden="true"
    >
      {/* Ambient background soft glow */}
      {showGlow && (
        <motion.div
          animate={{
            scale: isHovered ? [1.1, 1.25, 1.1] : [1, 1.1, 1],
            opacity: isHovered ? [0.45, 0.65, 0.45] : [0.2, 0.35, 0.2],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-500/30 via-indigo-500/20 to-emerald-400/30 blur-xl pointer-events-none"
        />
      )}

      {/* Main floating body container */}
      <motion.div
        animate={{
          y: isHovered ? [-2, -10, -2] : [0, -7, 0],
          rotate: isHovered ? [-2, 2, -2] : [-1, 1, -1],
        }}
        transition={{
          duration: isHovered ? 2.2 : 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative w-full h-full flex items-center justify-center"
      >
        <svg
          viewBox="0 0 200 230"
          className="w-full h-full overflow-visible drop-shadow-[0_8px_16px_rgba(0,0,0,0.25)]"
        >
          <defs>
            {/* Core electric blue gradient */}
            <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="60%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </radialGradient>

            {/* Arm blue gradient */}
            <linearGradient id="armBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>

            {/* Head/Body soft shell gradient */}
            <linearGradient id="robotWhite" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="90%" stopColor="#f3f4f6" />
              <stop offset="100%" stopColor="#e5e7eb" />
            </linearGradient>
          </defs>

          {/* ===================================================
              1. LEFT DETACHED FLOATING ARM
          =================================================== */}
          <motion.g
            animate={{
              y: [0, 4, 0],
              rotate: isHovered ? [-6, -1, -6] : [-3, 2, -3],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.2,
            }}
            style={{ transformOrigin: "45px 125px" }}
          >
            {/* White upper cap */}
            <path
              d="M 38 116 C 44 113, 56 122, 53 134 C 47 132, 40 126, 38 116 Z"
              fill="url(#robotWhite)"
              stroke="#1f2937"
              strokeWidth="2.5"
            />
            {/* Blue forearm & hand */}
            <path
              d="M 49 130 C 51 144, 42 165, 33 178 C 30 182, 25 180, 24 176 C 21 166, 32 142, 43 129 Z"
              fill="url(#armBlue)"
              stroke="#1f2937"
              strokeWidth="2.5"
            />
            {/* Dark inner grip accent */}
            <path
              d="M 43 134 C 45 146, 39 157, 33 162 C 34 153, 38 141, 43 134 Z"
              fill="#111827"
            />
            {/* Hand seam */}
            <path
              d="M 27 170 C 29 172, 33 173, 36 172"
              stroke="#1f2937"
              strokeWidth="1.8"
              fill="none"
            />
          </motion.g>

          {/* ===================================================
              2. RIGHT DETACHED FLOATING ARM
          =================================================== */}
          <motion.g
            animate={{
              y: [0, 4, 0],
              rotate: isHovered ? [6, 1, 6] : [3, -2, 3],
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.4,
            }}
            style={{ transformOrigin: "155px 125px" }}
          >
            {/* White upper cap */}
            <path
              d="M 162 116 C 156 113, 144 122, 147 134 C 153 132, 160 126, 162 116 Z"
              fill="url(#robotWhite)"
              stroke="#1f2937"
              strokeWidth="2.5"
            />
            {/* Blue forearm & hand */}
            <path
              d="M 151 130 C 149 144, 158 165, 167 178 C 170 182, 175 180, 176 176 C 179 166, 168 142, 157 129 Z"
              fill="url(#armBlue)"
              stroke="#1f2937"
              strokeWidth="2.5"
            />
            {/* Dark inner grip accent */}
            <path
              d="M 157 134 C 155 146, 161 157, 167 162 C 166 153, 162 141, 157 134 Z"
              fill="#111827"
            />
            {/* Hand seam */}
            <path
              d="M 173 170 C 171 172, 167 173, 164 172"
              stroke="#1f2937"
              strokeWidth="1.8"
              fill="none"
            />
          </motion.g>

          {/* ===================================================
              3. TORSO (Egg / Capsule Body)
          =================================================== */}
          <g>
            {/* Torso main outline & fill */}
            <path
              d="M 64 108 C 60 114, 58 135, 60 156 C 63 182, 85 210, 100 215 C 115 210, 137 182, 140 156 C 142 135, 140 114, 136 108 C 126 104, 74 104, 64 108 Z"
              fill="url(#robotWhite)"
              stroke="#1f2937"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />

            {/* Subtle vertical center seam */}
            <line
              x1="100"
              y1="106"
              x2="100"
              y2="214"
              stroke="#e5e7eb"
              strokeWidth="1.5"
            />

            {/* CHEST CORE (Arc Reactor / Power Core) */}
            <circle
              cx="100"
              cy="150"
              r="17"
              fill="url(#coreGlow)"
              stroke="#1f2937"
              strokeWidth="2.2"
            />
            <circle
              cx="100"
              cy="150"
              r="9"
              fill="#111827"
            />
            {/* Core highlight dot */}
            <circle
              cx="98"
              cy="148"
              r="2.5"
              fill="#93c5fd"
            />
          </g>

          {/* ===================================================
              4. NECK & COLLAR
          =================================================== */}
          {/* Dark neck stem */}
          <rect
            x="94"
            y="94"
            width="12"
            height="15"
            rx="2"
            fill="#1f2937"
          />
          {/* Lime green neck collar */}
          <path
            d="M 88 107 C 94 110, 106 110, 112 107 C 110 111, 90 111, 88 107 Z"
            fill="#84cc16"
            stroke="#1f2937"
            strokeWidth="1.8"
          />

          {/* ===================================================
              5. HEAD & VISOR
          =================================================== */}
          {/* Side ear caps (headphones) */}
          <rect
            x="40"
            y="54"
            width="14"
            height="26"
            rx="7"
            fill="#1f2937"
          />
          <rect
            x="146"
            y="54"
            width="14"
            height="26"
            rx="7"
            fill="#1f2937"
          />

          {/* Head dome outer shell */}
          <rect
            x="48"
            y="30"
            width="104"
            height="72"
            rx="36"
            fill="url(#robotWhite)"
            stroke="#1f2937"
            strokeWidth="3"
          />

          {/* Top antenna base (green) */}
          <path
            d="M 90 32 C 94 28, 106 28, 110 32 Z"
            fill="#84cc16"
            stroke="#1f2937"
            strokeWidth="2"
          />
          {/* Antenna stem */}
          <line
            x1="100"
            y1="28"
            x2="100"
            y2="12"
            stroke="#1f2937"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Antenna green beacon bulb */}
          <circle
            cx="100"
            cy="10"
            r="5.5"
            fill="#84cc16"
            stroke="#1f2937"
            strokeWidth="2"
          />
          {/* Antenna glowing pulse */}
          <motion.circle
            cx="100"
            cy="10"
            r="8"
            fill="none"
            stroke="#a3e635"
            strokeWidth="1.5"
            animate={{ scale: [1, 1.6, 1], opacity: [0.8, 0, 0.8] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
          />

          {/* DARK VISOR SCREEN */}
          <rect
            x="60"
            y="42"
            width="80"
            height="48"
            rx="24"
            fill="#18181b"
            stroke="#27272a"
            strokeWidth="1.5"
          />

          {/* ===================================================
              6. PIXELATED EYES & SMILE (Authentic Reference Look)
          =================================================== */}
          {/* LEFT PIXEL EYE (2x2 grid of crisp white pixel squares) */}
          <g transform="translate(73, 54)">
            <rect x="0" y="0" width="6" height="6" fill="#ffffff" />
            <rect x="7" y="0" width="6" height="6" fill="#ffffff" />
            <rect x="0" y="7" width="6" height="6" fill="#ffffff" />
            <rect x="7" y="7" width="6" height="6" fill="#ffffff" />
          </g>

          {/* RIGHT PIXEL EYE (2x2 grid of crisp white pixel squares) */}
          <g transform="translate(114, 54)">
            <rect x="0" y="0" width="6" height="6" fill="#ffffff" />
            <rect x="7" y="0" width="6" height="6" fill="#ffffff" />
            <rect x="0" y="7" width="6" height="6" fill="#ffffff" />
            <rect x="7" y="7" width="6" height="6" fill="#ffffff" />
          </g>

          {/* PIXELATED SMILE (Authentic staircase pixel smile from video) */}
          <g transform="translate(85, 68)">
            {/* Left corner up */}
            <rect x="2" y="0" width="5" height="5" fill="#ffffff" />
            {/* Smile bottom run */}
            <rect x="7" y="5" width="5" height="5" fill="#ffffff" />
            <rect x="12" y="5" width="5" height="5" fill="#ffffff" />
            <rect x="17" y="5" width="5" height="5" fill="#ffffff" />
            {/* Right corner up */}
            <rect x="22" y="0" width="5" height="5" fill="#ffffff" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
