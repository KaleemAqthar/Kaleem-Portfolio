import React from "react";
import {
  ExternalLink,
  Award,
  FileText,
  ShoppingCart,
  Bot,
  FolderKanban,
  CheckCircle2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

/**
 * EvidenceCard.jsx
 * Faithful implementation of project and credential cards.
 * Supports both Light and Dark modes with responsive 2-column grid adaptation.
 */

export default function EvidenceCard({ item }) {
  if (!item) return null;

  // Normalize project type if not explicitly set
  const isProject = item.type === "project" || item.live || item.github;

  // Case 1: Project Card
  if (isProject) {
    const isEcom = item.title?.toLowerCase().includes("shopii");
    const isAI = item.title?.toLowerCase().includes("resume") || item.title?.toLowerCase().includes("ai");

    return (
      <div className="evidence-card flex flex-col justify-between group text-left">
        <div className="flex items-start space-x-2.5 mb-2">
          <div className="evidence-card-icon p-2 flex-shrink-0">
            {isEcom ? (
              <ShoppingCart className="w-4 h-4" />
            ) : isAI ? (
              <FileText className="w-4 h-4" />
            ) : (
              <FolderKanban className="w-4 h-4" />
            )}
          </div>
          <div>
            <h4 className="font-semibold text-xs sm:text-sm leading-snug">
              {item.title}
            </h4>
            <p className="text-[11px] mt-0.5">
              {item.tagline || (isAI ? "RAG & Gemini Powered" : "Deployed Project Evidence")}
            </p>
          </div>
        </div>

        <div className="evidence-card-actions">
          {item.live && item.live !== "#" && (
            <a
              href={item.live}
              target="_blank"
              rel="noopener noreferrer"
              className="card-btn-primary"
              aria-label={`Open live demo of ${item.title}`}
            >
              <span className="truncate">Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
            </a>
          )}

          {item.github && (
            <a
              href={item.github}
              target="_blank"
              rel="noopener noreferrer"
              className="card-btn-github"
              title="GitHub Repository"
              aria-label={`View GitHub repository for ${item.title}`}
            >
              <FaGithub className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    );
  }

  // Case 2: Certificate Card
  if (item.type === "certificate") {
    return (
      <div className="evidence-card flex flex-col justify-between group text-left">
        <div className="flex items-start space-x-2.5 mb-2">
          <div className="evidence-card-icon p-2 flex-shrink-0">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4 className="font-semibold text-xs sm:text-sm leading-snug">
                {item.title}
              </h4>
              <span className="verified-badge">
                <CheckCircle2 size={10} />
                Verified
              </span>
            </div>
            <p className="text-[11px] mt-0.5">
              {item.organization || (item.url?.includes("coursera") ? "Meta · Coursera" : "Codegnan IT Solutions")}
              {item.issueDate && ` · ${item.issueDate}`}
            </p>
          </div>
        </div>

        <div className="evidence-card-actions">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="card-btn-primary"
            aria-label={`View certificate for ${item.title}`}
          >
            <span className="truncate">{item.isLocalPdf ? "View Certificate (PDF)" : "Verify Online"}</span>
            <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
          </a>
        </div>
      </div>
    );
  }

  // Case 3: Official Resume Card
  if (item.type === "resume") {
    return (
      <div className="evidence-card flex flex-col justify-between group text-left">
        <div className="flex items-start space-x-2.5 mb-2">
          <div className="evidence-card-icon p-2 flex-shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-semibold text-xs sm:text-sm leading-snug">
              Official Resume (PDF)
            </h4>
            <p className="text-[11px] mt-0.5">
              Somapalyam Kaleem Aqthar · Verified Credentials
            </p>
          </div>
        </div>

        <div className="evidence-card-actions">
          <a
            href={item.url || "/Kaleem_Aqthar_Resume.pdf"}
            target="_blank"
            rel="noopener noreferrer"
            className="card-btn-primary"
            aria-label="View official resume in PDF format"
          >
            <span className="truncate">View Resume (PDF)</span>
            <ExternalLink className="w-3.5 h-3.5 flex-shrink-0" />
          </a>
        </div>
      </div>
    );
  }

  return null;
}
