import { useEffect, useState } from "react";

/**
 * The page's signature element: a small code-editor-style window whose
 * body types itself out, character by character, like a terminal.
 * Respects prefers-reduced-motion by rendering the full text instantly.
 */
export default function TerminalWindow({ lines = [], className = "" }) {
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const [renderedLines, setRenderedLines] = useState(
    prefersReducedMotion ? lines : lines.map(() => "")
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    let lineIndex = 0;
    let charIndex = 0;
    let cancelled = false;

    function typeNext() {
      if (cancelled || lineIndex >= lines.length) return;

      const currentLine = lines[lineIndex];
      charIndex += 1;

      setRenderedLines((prev) => {
        const next = [...prev];
        next[lineIndex] = currentLine.slice(0, charIndex);
        return next;
      });

      if (charIndex >= currentLine.length) {
        lineIndex += 1;
        charIndex = 0;
        setTimeout(typeNext, 320);
      } else {
        setTimeout(typeNext, 18 + Math.random() * 20);
      }
    }

    const start = setTimeout(typeNext, 400);
    return () => {
      cancelled = true;
      clearTimeout(start);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`rounded-xl border border-line dark:border-line-dark bg-surface dark:bg-surface-dark-raised shadow-card dark:shadow-card-dark overflow-hidden ${className}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line dark:border-line-dark px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#EC6A5E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#F4BF4F]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#61C454]" />
        <span className="ml-3 font-mono text-xs text-ink-soft dark:text-text-dark-soft">
          status.sh
        </span>
      </div>
      <div className="px-5 py-4 font-mono text-[13px] leading-6 sm:text-sm">
        {renderedLines.map((text, i) => (
          <div key={i} className="text-ink-soft dark:text-text-dark-soft">
            <span className="text-signal">➜</span> {text}
            {i === renderedLines.length - 1 && (
              <span className="ml-0.5 inline-block h-4 w-[7px] translate-y-[2px] bg-accent align-middle animate-blink" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
