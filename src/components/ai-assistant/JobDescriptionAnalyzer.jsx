import React, { useState } from "react";
import { Briefcase, Sparkles, X, CornerDownLeft } from "lucide-react";

/**
 * JobDescriptionAnalyzer.jsx
 * Recruiter-focused Job Description Analyzer form.
 * Works seamlessly in both Light and Dark themes:
 * - Clean neutral surface with subtle borders
 * - 1-click sample job description buttons
 * - Character count tracker and validation
 */

const SAMPLE_JDS = [
  {
    label: "Python Full-Stack",
    text: `Job Title: Python Full Stack Developer
Responsibilities:
- Build and maintain scalable web applications using Python and React.js.
- Develop secure RESTful APIs with Flask or Django and connect with relational databases (MySQL/PostgreSQL).
- Implement responsive user interfaces with HTML5, CSS3, JavaScript.
- Manage deployments on AWS EC2 or cloud infrastructure.
Requirements:
- Strong knowledge of Python, REST APIs, and React.js.
- Experience with Git, SQL databases, and user authentication.
- Familiarity with Generative AI / LLMs is a plus.`,
  },
  {
    label: "Backend Engineer (FastAPI/Node)",
    text: `Job Title: Backend Web Engineer
Requirements:
- 1+ years experience building backend services and APIs.
- Experience with FastAPI, Node.js, and PostgreSQL.
- Strong understanding of REST architecture, database schema design, and asynchronous programming.
- Git and CI/CD pipelines.`,
  },
  {
    label: "Mobile/Native Role (Gaps Check)",
    text: `Job Title: Senior iOS Swift Developer
Requirements:
- 5+ years experience building native iOS mobile applications in Swift and SwiftUI.
- Deep expertise in CoreData, Metal, and Xcode Instruments.
- Published at least 4 consumer apps to the Apple App Store.`,
  },
];

export default function JobDescriptionAnalyzer({
  onAnalyze = () => {},
  onCancel = () => {},
  isAnalyzing = false,
}) {
  const [jobText, setJobText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!jobText || jobText.trim().length < 20) {
      setError("Please paste a meaningful job description (at least 20 characters).");
      return;
    }
    setError("");
    onAnalyze(jobText.trim());
  };

  return (
    <div className="flex flex-col gap-4 p-5 rounded-2xl bg-white dark:bg-[#141414]/95 border border-neutral-200 dark:border-[#262626] shadow-lg dark:shadow-2xl text-left my-2 backdrop-blur-md">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400 border border-purple-500/20 dark:border-purple-500/30 flex-shrink-0">
            <Briefcase className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-neutral-900 dark:text-white leading-tight">
              Job Description Analyzer
            </h3>
            <p className="text-xs text-neutral-500 dark:text-gray-400 mt-0.5">
              Paste a job opening to evaluate Kaleem's fit, matching skills &amp; gaps
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onCancel}
          disabled={isAnalyzing}
          className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/10 transition"
          aria-label="Close job analyzer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Sample Quick Fillers */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="text-xs font-medium text-neutral-500 dark:text-gray-400 mr-1 flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
          Try sample:
        </span>
        {SAMPLE_JDS.map((sample, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => {
              setJobText(sample.text);
              setError("");
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-neutral-100 hover:bg-purple-50 text-neutral-700 hover:text-purple-700 border border-neutral-200 dark:bg-[#181818] dark:text-neutral-300 dark:border-[#262626] dark:hover:border-purple-500/40 dark:hover:text-purple-300 dark:hover:bg-[#222222] transition-all"
          >
            {sample.label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <textarea
          value={jobText}
          onChange={(e) => {
            setJobText(e.target.value);
            if (error) setError("");
          }}
          disabled={isAnalyzing}
          rows={5}
          maxLength={4000}
          placeholder="Paste job title, responsibilities, required qualifications, and tech stack here..."
          className="w-full p-3.5 rounded-xl text-xs sm:text-[13px] leading-relaxed bg-neutral-50 dark:bg-[#0e0e0e] border border-neutral-200 dark:border-[#262626] text-neutral-900 dark:text-gray-100 placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 focus:ring-1 focus:ring-purple-500 transition resize-y shadow-inner"
        />

        <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-gray-400">
          <span>{jobText.length} / 4000 characters</span>
          {error && <span className="text-rose-600 dark:text-rose-400 font-medium">{error}</span>}
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-1">
          <button
            type="button"
            onClick={onCancel}
            disabled={isAnalyzing}
            className="px-3.5 py-2 rounded-xl text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:text-gray-400 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-[#202020] transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isAnalyzing || !jobText.trim()}
            className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-xl text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white shadow-sm transition disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span>Analyze Job Fit</span>
            <CornerDownLeft size={13} />
          </button>
        </div>
      </form>
    </div>
  );
}
