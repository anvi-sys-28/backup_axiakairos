import React, { useEffect, useState } from "react";

/*
 * Terminal-style rotating text: types a phrase out character by character,
 * holds it, deletes it, then types the next one, with a solid block caret.
 * The phrase list should be a stable module-level constant.
 */

interface TypingTextProps {
  phrases: string[];
  className?: string;
  caretClassName?: string;
  /** ms per character while typing */
  typeMs?: number;
  /** ms per character while deleting */
  deleteMs?: number;
  /** ms to hold a completed phrase */
  holdMs?: number;
}

export const TypingText: React.FC<TypingTextProps> = ({
  phrases,
  className = "",
  caretClassName = "",
  typeMs = 46,
  deleteMs = 22,
  holdMs = 1900,
}) => {
  const [reduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [text, setText] = useState(reduced ? phrases[0] : "");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const phrase = phrases[index % phrases.length];

    let delay = typeMs;
    if (!deleting) {
      if (text.length >= phrase.length) delay = holdMs;
    } else {
      delay = text.length > 0 ? deleteMs : 260;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (text.length < phrase.length) {
          setText(phrase.slice(0, text.length + 1));
        } else {
          setDeleting(true);
        }
      } else if (text.length > 0) {
        setText(text.slice(0, -1));
      } else {
        setDeleting(false);
        setIndex((n) => (n + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, phrases, reduced, typeMs, deleteMs, holdMs]);

  return (
    <span className={`inline-flex items-baseline ${className}`}>
      <style>{`
        @keyframes typingCaretBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .typing-caret {
          display: inline-block;
          width: 0.55em;
          height: 1.02em;
          margin-left: 0.12em;
          background: currentColor;
          transform: translateY(0.12em);
          animation: typingCaretBlink 1.05s steps(1, end) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .typing-caret { animation: none; opacity: 0.55; }
        }
      `}</style>
      <span aria-hidden="true" className="min-h-[1.4em] whitespace-pre">
        {text}
      </span>
      <span className={`typing-caret ${caretClassName}`} aria-hidden="true" />
      <span className="sr-only">{phrases.join(". ")}</span>
    </span>
  );
};

export default TypingText;
