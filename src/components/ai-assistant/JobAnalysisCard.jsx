import React from "react";
import {
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Sparkles,
  ArrowRight,
  TrendingUp,
  FileCheck,
} from "lucide-react";
import EvidenceCard from "./EvidenceCard";

/**
 * JobAnalysisCard.jsx
 * Recruiter dashboard card for job description fit evaluation.
 * Art-directed with support for both Light and Dark modes.
 */

export default function JobAnalysisCard({ analysis }) {
  if (!analysis) return null;

  const {
    fit_score = 0,
    assessment = "Partial Match",
    score_explanation = "",
    matching_skills = [],
    missing_requirements = [],
    transferable_skills = [],
    strengths = [],
    recommendation = "",
    next_steps = [],
    evidence_cards = [],
  } = analysis;

  const getAssessmentTheme = () => {
    switch (assessment) {
      case "Strong Match":
        return {
          badgeBg: "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
          barColor: "bg-emerald-500",
          textColor: "text-emerald-600 dark:text-emerald-400",
        };
      case "Potential Match":
        return {
          badgeBg: "bg-purple-500/10 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/30",
          barColor: "bg-purple-500",
          textColor: "text-purple-600 dark:text-purple-400",
        };
      case "Partial Match":
        return {
          badgeBg: "bg-amber-500/10 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30",
          barColor: "bg-amber-500",
          textColor: "text-amber-600 dark:text-amber-400",
        };
      case "Significant Skill Gaps":
      default:
        return {
          badgeBg: "bg-rose-500/10 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300 border-rose-500/30",
          barColor: "bg-rose-500",
          textColor: "text-rose-600 dark:text-rose-400",
        };
    }
  };

  const theme = getAssessmentTheme();

  return (
    <div className="flex flex-col gap-5 text-left my-3 p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#141414]/95 border border-neutral-200 dark:border-[#262626] shadow-md dark:shadow-2xl text-neutral-800 dark:text-gray-200 backdrop-blur-sm">
      
      {/* ===================================================
          A & B: JOB FIT SCORE & OVERALL ASSESSMENT
      =================================================== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-[#262626]">
        <div>
          <div className="flex items-center gap-1.5 text-neutral-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider">
            <TrendingUp size={14} className={theme.textColor} />
            <span>Profile Compatibility</span>
          </div>

          <div className="mt-1.5 flex items-baseline gap-3">
            <span className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
              {fit_score}%
            </span>
            <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${theme.badgeBg}`}>
              {assessment}
            </span>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="w-full sm:w-48">
          <div className="h-2 w-full bg-neutral-100 dark:bg-[#222222] rounded-full overflow-hidden">
            <div
              className={`h-full ${theme.barColor} transition-all duration-700 ease-out`}
              style={{ width: `${Math.min(fit_score, 100)}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-neutral-500 dark:text-gray-400 font-medium">
            Calculated against verified qualifications
          </p>
        </div>
      </div>

      {score_explanation && (
        <p className="text-sm text-neutral-600 dark:text-gray-300 leading-relaxed">
          {score_explanation}
        </p>
      )}

      {/* ===================================================
          C: MATCHING SKILLS
      =================================================== */}
      {matching_skills.length > 0 && (
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 size={14} />
            Matching Skills &amp; Verified Evidence ({matching_skills.length})
          </h4>
          <div className="grid gap-2">
            {matching_skills.map((skill, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08] border border-emerald-500/20 text-xs leading-relaxed"
              >
                <div className="font-semibold text-neutral-900 dark:text-white text-[13px]">
                  {skill.name}
                </div>
                <div className="text-neutral-600 dark:text-gray-300 text-xs mt-0.5">
                  {skill.evidence}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================
          D: MISSING OR UNVERIFIED REQUIREMENTS
      =================================================== */}
      {missing_requirements.length > 0 && (
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
            <AlertTriangle size={14} />
            Missing or Unverified Requirements ({missing_requirements.length})
          </h4>
          <div className="grid gap-2">
            {missing_requirements.map((req, idx) => (
              <div
                key={idx}
                className="p-3 rounded-xl bg-amber-500/[0.06] dark:bg-amber-500/[0.08] border border-amber-500/20 text-xs leading-relaxed"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-neutral-900 dark:text-white text-[13px]">
                    {req.name}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/20 dark:border-amber-500/30 font-medium">
                    {req.type || "Unverified in Profile"}
                  </span>
                </div>
                <div className="text-neutral-600 dark:text-gray-300 text-xs mt-1">
                  {req.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================
          E: RELEVANT STRENGTHS
      =================================================== */}
      {strengths.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
            <Sparkles size={14} />
            Targeted Strengths
          </h4>
          <ul className="space-y-2 text-sm text-neutral-600 dark:text-gray-300 pl-1">
            {strengths.map((str, idx) => (
              <li key={idx} className="flex items-start space-x-2.5 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500 dark:bg-purple-400 mt-2 flex-shrink-0 shadow-[0_0_8px_rgba(168,85,247,0.4)] dark:shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ===================================================
          F: TRANSFERABLE SKILLS & LEARNING POTENTIAL
      =================================================== */}
      {transferable_skills.length > 0 && (
        <div className="p-4 rounded-xl bg-neutral-50 dark:bg-[#181818] border border-neutral-200 dark:border-purple-500/25 space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 flex items-center gap-1.5">
            <Lightbulb size={14} />
            Transferable Skills &amp; Adjacent Foundations
          </h4>
          <div className="space-y-1.5 text-xs text-neutral-600 dark:text-gray-300">
            {transferable_skills.map((item, idx) => (
              <p key={idx} className="leading-relaxed">
                <strong className="text-neutral-900 dark:text-white font-semibold">{item.name}:</strong>{" "}
                {item.transferableNote}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================
          G: APPLICATION RECOMMENDATION
      =================================================== */}
      {recommendation && (
        <div className="p-4 rounded-xl bg-neutral-50 dark:bg-[#181818] border border-neutral-200 dark:border-[#262626] space-y-1.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 dark:text-white flex items-center gap-1.5">
            <FileCheck size={14} className="text-purple-600 dark:text-purple-400" />
            Application Recommendation
          </h4>
          <p className="text-sm leading-relaxed text-neutral-600 dark:text-gray-300">
            {recommendation}
          </p>
        </div>
      )}

      {/* ===================================================
          H: RECOMMENDED NEXT STEPS
      =================================================== */}
      {next_steps.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-gray-400">
            Recommended Actions to Strengthen Application
          </h4>
          <div className="space-y-2">
            {next_steps.map((step, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-600 dark:text-gray-300"
              >
                <ArrowRight size={14} className="text-purple-600 dark:text-purple-400 mt-1 flex-shrink-0" />
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================
          SUPPORTING EVIDENCE LINKS
      =================================================== */}
      {evidence_cards.length > 0 && (
        <div className="pt-3 border-t border-neutral-200 dark:border-[#262626] space-y-2.5">
          <h4 className="text-xs font-semibold text-neutral-500 dark:text-gray-400">
            Supporting Evidence
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {evidence_cards.map((ev, idx) => (
              <EvidenceCard key={idx} item={ev} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
