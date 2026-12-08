import { Fragment } from 'react';

interface InlineFormattedTextProps {
  text: string;
}

/**
 * Renders prose with backtick-wrapped inline code spans (`let`, `var`, etc.)
 * and bold segments (**text**) styled cleanly like Swift.org documentation.
 */
export function InlineFormattedText({ text }: InlineFormattedTextProps) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="px-1.5 py-0.5 mx-0.5 rounded-md font-mono text-[0.86em] bg-slate-100 dark:bg-slate-800 text-sky-600 dark:text-sky-300 border border-slate-200/80 dark:border-slate-700/80"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-slate-900 dark:text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
