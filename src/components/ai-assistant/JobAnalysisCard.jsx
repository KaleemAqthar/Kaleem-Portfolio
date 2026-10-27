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
    // All assessment variants now use the same monochrome tokens;
    // differentiation is in the label text only.
    return {
      badgeBg: "",          // handled by .assessment-badge in CSS
      barColor: "",         // handled by .progress-fill in CSS
      textColor: "",        // handled by .section-icon in CSS
    };
  };

  const theme = getAssessmentTheme();

  return (
    <div className="job-analysis-card flex flex-col gap-5 text-left my-3 backdrop-blur-sm">
      
      {/* A & B: JOB FIT SCORE & OVERALL ASSESSMENT */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b section-divider">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider subtle-text">
            <TrendingUp size={14} className="section-icon" />
            <span>Profile Compatibility</span>
          </div>

          <div className="mt-1.5 flex items-baseline gap-3">
            <span className="fit-score text-3xl sm:text-4xl tracking-tight">
              {fit_score}%
            </span>
            <span className="assessment-badge px-2.5 py-1 font-bold">
              {assessment}
            </span>
          </div>
        </div>

        {/* Visual Progress Bar */}
        <div className="w-full sm:w-48">
          <div className="progress-track h-2 w-full">
            <div
              className="progress-fill"
              style={{ width: `${Math.min(fit_score, 100)}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] font-medium subtle-text">
            Calculated against verified qualifications
          </p>
        </div>
      </div>

      {score_explanation && (
        <p className="text-sm leading-relaxed">{score_explanation}</p>
      )}

      {/* C: MATCHING SKILLS */}
      {matching_skills.length > 0 && (
        <div className="space-y-2.5">
          <h4 className="flex items-center gap-1.5">
            <CheckCircle2 size={14} className="section-icon" />
            Matching Skills & Verified Evidence ({matching_skills.length})
          </h4>
          <div className="grid gap-2">
            {matching_skills.map((skill, idx) => (
              <div key={idx} className="skill-row p-3 text-xs leading-relaxed">
                <div className="skill-name text-[13px]">{skill.name}</div>
                <div className="skill-evidence text-xs mt-0.5">{skill.evidence}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* D: MISSING OR UNVERIFIED REQUIREMENTS */}
      {missing_requirements.length > 0 && (
        <div className="space-y-2.5">
          <h4 className="flex items-center gap-1.5">
            <AlertTriangle size={14} className="section-icon" />
            Missing or Unverified Requirements ({missing_requirements.length})
          </h4>
          <div className="grid gap-2">
            {missing_requirements.map((req, idx) => (
              <div key={idx} className="missing-row p-3 text-xs leading-relaxed">
                <div className="flex items-center justify-between gap-2">
                  <span className="skill-name text-[13px]">{req.name}</span>
                  <span className="missing-type-badge px-2 py-0.5 font-medium">
                    {req.type || "Unverified in Profile"}
                  </span>
                </div>
                <div className="skill-evidence text-xs mt-1">{req.note}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* E: RELEVANT STRENGTHS */}
      {strengths.length > 0 && (
        <div className="space-y-2">
          <h4 className="flex items-center gap-1.5">
            <Sparkles size={14} className="section-icon" />
            Targeted Strengths
          </h4>
          <ul className="space-y-2 text-sm pl-1">
            {strengths.map((str, idx) => (
              <li key={idx} className="flex items-start space-x-2.5 leading-relaxed">
                <span className="strength-bullet w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" />
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* F: TRANSFERABLE SKILLS */}
      {transferable_skills.length > 0 && (
        <div className="info-box p-4 space-y-2">
          <h4 className="flex items-center gap-1.5">
            <Lightbulb size={14} className="section-icon" />
            Transferable Skills &amp; Adjacent Foundations
          </h4>
          <div className="space-y-1.5 text-xs">
            {transferable_skills.map((item, idx) => (
              <p key={idx} className="leading-relaxed">
                <strong className="font-semibold">{item.name}:</strong>{" "}
                {item.transferableNote}
              </p>
            ))}
          </div>
        </div>
      )}

      {/* G: APPLICATION RECOMMENDATION */}
      {recommendation && (
        <div className="info-box p-4 space-y-1.5">
          <h4 className="flex items-center gap-1.5">
            <FileCheck size={14} className="section-icon" />
            Application Recommendation
          </h4>
          <p className="text-sm leading-relaxed">{recommendation}</p>
        </div>
      )}

      {/* H: RECOMMENDED NEXT STEPS */}
      {next_steps.length > 0 && (
        <div className="space-y-2">
          <h4>Recommended Actions to Strengthen Application</h4>
          <div className="space-y-2">
            {next_steps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                <ArrowRight size={14} className="next-step-icon mt-1 flex-shrink-0" />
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
        <div className="pt-3 border-t section-divider space-y-2.5">
          <h4>Supporting Evidence</h4>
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
