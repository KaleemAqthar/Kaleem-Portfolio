import React from "react";
import { ExternalLink } from "lucide-react";

/**
 * MarkdownRenderer.jsx
 * Safe, zero-dependency Markdown renderer for chat messages.
 * Seamlessly adapts to both Light and Dark modes using shared design tokens:
 * - Glowing bullet dots calibrated for high contrast in light & dark modes
 * - Clean 14–15px typography scale with relaxed line-height (1.6)
 * - Safe token parsing without dangerouslySetInnerHTML
 */

// Helper to parse inline styles into React nodes
function parseInline(text) {
  if (!text) return null;

  const tokens = [];
  // Pattern matches: [label](url), **bold**, `code`, *italic*
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`|\*([^*]+)\*/g;

  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.substring(lastIndex, match.index));
    }

    if (match[1] && match[2]) {
      const label = match[1].trim();
      const url = match[2];
      const isLiveDemo = /live\s*demo|view\s*live/i.test(label);
      const isGithub = /github|source\s*code|repo/i.test(label) || url.includes("github.com");

      if (isLiveDemo) {
        tokens.push(
          <a
            key={`link-${key++}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="live-demo-pill"
          >
            <span>{label}</span>
            <ExternalLink size={12} className="flex-shrink-0" />
          </a>
        );
      } else if (isGithub) {
        tokens.push(
          <a
            key={`link-${key++}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="github-link-pill"
          >
            <span>{label}</span>
            <ExternalLink size={12} className="flex-shrink-0" />
          </a>
        );
      } else {
        tokens.push(
          <a
            key={`link-${key++}`}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium underline underline-offset-2 transition-colors"
          >
            <span>{label}</span>
            <ExternalLink size={11} className="inline flex-shrink-0 opacity-80" />
          </a>
        );
      }
    } else if (match[3]) {
      // Bold: **text**
      tokens.push(
        <strong key={`bold-${key++}`} className="font-semibold text-neutral-900 dark:text-white">
          {match[3]}
        </strong>
      );
    } else if (match[4]) {
      // Code: `text`
      tokens.push(
        <code
          key={`code-${key++}`}
          className="px-1.5 py-0.5 rounded border text-[12.5px] font-mono"
        >
          {match[4]}
        </code>
      );
    } else if (match[5]) {
      // Italic: *text*
      tokens.push(
        <em key={`italic-${key++}`} className="italic text-neutral-600 dark:text-gray-400">
          {match[5]}
        </em>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push(text.substring(lastIndex));
  }

  return tokens;
}

export default function MarkdownRenderer({ content, className = "" }) {
  if (!content) return null;

  const lines = content.split("\n");
  const blocks = [];
  let currentList = null;

  const flushList = () => {
    if (currentList) {
      if (currentList.type === "bullet") {
        blocks.push(
          <ul key={`ul-${blocks.length}`} className="space-y-2 pt-0.5 pl-0.5">
            {currentList.items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start space-x-2.5 text-[13.5px] leading-relaxed"
              >
                <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" />
                <div className="flex-1">{parseInline(item)}</div>
              </li>
            ))}
          </ul>
        );
      } else {
        blocks.push(
          <ol key={`ol-${blocks.length}`} className="space-y-2.5 pt-1 pl-0.5">
            {currentList.items.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start space-x-2.5 text-sm leading-relaxed"
              >
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full border text-[10.5px] font-bold mt-1 flex-shrink-0">
                  {idx + 1}
                </span>
                <div className="flex-1">{parseInline(item)}</div>
              </li>
            ))}
          </ol>
        );
      }
      currentList = null;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (!trimmed) {
      flushList();
      continue;
    }

    const bulletMatch = trimmed.match(/^(?:•|-|\*)\s+(.*)$/);
    if (bulletMatch) {
      if (!currentList || currentList.type !== "bullet") {
        flushList();
        currentList = { type: "bullet", items: [] };
      }
      currentList.items.push(bulletMatch[1]);
      continue;
    }

    const numberMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (numberMatch) {
      if (!currentList || currentList.type !== "number") {
        flushList();
        currentList = { type: "number", items: [] };
      }
      currentList.items.push(numberMatch[1]);
      continue;
    }

    flushList();

    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h4
          key={`h4-${i}`}
          className="mt-3.5 mb-1.5 text-xs sm:text-sm font-semibold tracking-tight"
        >
          {parseInline(trimmed.replace(/^###\s+/, ""))}
        </h4>
      );
    } else if (trimmed.startsWith("## ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="mt-4 mb-2 text-sm sm:text-base font-bold text-neutral-900 dark:text-white tracking-tight"
        >
          {parseInline(trimmed.replace(/^##\s+/, ""))}
        </h3>
      );
    } else {
      blocks.push(
        <p
          key={`p-${i}`}
          className="my-2 first:mt-0 last:mb-0 text-sm text-neutral-700 dark:text-gray-200 leading-relaxed"
        >
          {parseInline(trimmed)}
        </p>
      );
    }
  }

  flushList();

  return <div className={`markdown-content space-y-1.5 ${className}`}>{blocks}</div>;
}
