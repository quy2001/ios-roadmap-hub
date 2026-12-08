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
              className="px-1.5 py-0.5 mx-0.5 rounded-md font-mono text-[0.86em] bg-[#f5f5f7] dark:bg-[#2a2a2e] text-[#D9432B] dark:text-[#FF8A75] border border-[#e5e5ea] dark:border-[#3a3a3f]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
