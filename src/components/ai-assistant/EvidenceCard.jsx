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
      <div className="bg-neutral-50/90 hover:bg-white dark:bg-[#181818] dark:hover:bg-[#202020] border border-neutral-200/90 dark:border-[#262626] rounded-xl p-3.5 transition-all duration-200 flex flex-col justify-between group shadow-sm dark:shadow-md text-left">
        <div className="flex items-start space-x-2.5 mb-2">
          <div className="p-2 rounded-lg bg-purple-500/10 text-purple-600 border border-purple-500/20 dark:bg-purple-500/20 dark:text-purple-400 dark:border-purple-500/30 flex-shrink-0">
            {isEcom ? (
              <ShoppingCart className="w-4 h-4" />
            ) : isAI ? (
              <FileText className="w-4 h-4" />
            ) : (
              <FolderKanban className="w-4 h-4" />
            )}
          </div>
          <div>
            <h4 className="font-semibold text-neutral-900 dark:text-white text-xs sm:text-sm group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors leading-snug">
              {item.title}
            </h4>
            <p className="text-[11px] text-neutral-500 dark:text-gray-400 mt-0.5">
              {item.tagline || (isAI ? "RAG & Gemini Powered" : "Deployed Project Evidence")}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-neutral-200 dark:border-[#262626] mt-2">
          {item.live && item.live !== "#" && (
            <a
              href={item.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1.5 transition-all shadow-sm hover:shadow-purple-500/25"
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
              className="w-9 h-8 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 border border-neutral-300/80 dark:bg-[#202020] dark:hover:bg-[#282828] dark:text-gray-300 dark:border-[#262626] text-xs font-medium rounded-lg flex items-center justify-center transition-all flex-shrink-0"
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
      <div className="bg-neutral-50/90 hover:bg-white dark:bg-[#181818] dark:hover:bg-[#202020] border border-neutral-200/90 dark:border-[#262626] rounded-xl p-3.5 transition-all duration-200 flex flex-col justify-between group shadow-sm dark:shadow-md text-left">
        <div className="flex items-start space-x-2.5 mb-2">
          <div className="p-2 rounded-lg bg-purple-500/10 text-purple-600 border border-purple-500/20 dark:bg-purple-500/20 dark:text-purple-400 dark:border-purple-500/30 flex-shrink-0">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h4 className="font-semibold text-neutral-900 dark:text-white text-xs sm:text-sm group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors leading-snug">
                {item.title}
              </h4>
              <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded-full">
                <CheckCircle2 size={10} />
                Verified
              </span>
            </div>
            <p className="text-[11px] text-neutral-500 dark:text-gray-400 mt-0.5">
              {item.organization || (item.url?.includes("coursera") ? "Meta · Coursera" : "Codegnan IT Solutions")}
              {item.issueDate && ` · ${item.issueDate}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-neutral-200 dark:border-[#262626] mt-2">
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1.5 transition-all shadow-sm"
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
      <div className="bg-neutral-50/90 hover:bg-white dark:bg-[#181818] dark:hover:bg-[#202020] border border-neutral-200/90 dark:border-[#262626] rounded-xl p-3.5 transition-all duration-200 flex flex-col justify-between group shadow-sm dark:shadow-md text-left">
        <div className="flex items-start space-x-2.5 mb-2">
          <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400 dark:border-emerald-500/30 flex-shrink-0">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-semibold text-neutral-900 dark:text-white text-xs sm:text-sm group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors leading-snug">
              Official Resume (PDF)
            </h4>
            <p className="text-[11px] text-neutral-500 dark:text-gray-400 mt-0.5">
              Somapalyam Kaleem Aqthar · Verified Credentials
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-neutral-200 dark:border-[#262626] mt-2">
          <a
            href={item.url || "/Kaleem_Aqthar_Resume.pdf"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium py-1.5 px-3 rounded-lg flex items-center justify-center space-x-1.5 transition-all shadow-sm"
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
