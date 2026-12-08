import { BookText, Lightbulb } from 'lucide-react';
import type { ConceptSection } from '../../types/roadmap';
import { CodeRenderer } from './CodeRenderer';
import { InlineFormattedText } from './InlineFormattedText';

interface ConceptNarrativeSectionProps {
  concepts: ConceptSection[];
  isDark: boolean;
}

/**
 * Renders step-by-step narrative explanations paired with inline Swift code examples,
 * styled after The Swift Programming Language documentation.
 */
export function ConceptNarrativeSection({ concepts, isDark }: ConceptNarrativeSectionProps) {
  return (
    <div className="space-y-5">
      {concepts.map((section, idx) => (
        <article
          key={idx}
          className="rounded-2xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <span className="p-2 rounded-xl bg-[#F05138]/12 text-[#F05138] dark:text-[#FF694F] shrink-0 mt-0.5">
              <BookText className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#1d1d1f] dark:text-[#f5f5f7] leading-snug">
              {section.heading}
            </h3>
          </div>

          <div className="space-y-3 text-sm sm:text-[15px] text-[#3a3a3c] dark:text-[#d1d1d6] leading-relaxed">
            {section.narrative.map((paragraph, pIdx) => (
              <p key={pIdx}>
                <InlineFormattedText text={paragraph} />
              </p>
            ))}
          </div>

          {section.codeSnippet && (
            <CodeRenderer
              code={section.codeSnippet}
              language={section.codeLanguage ?? 'swift'}
              caption={section.codeCaption}
              isDark={isDark}
            />
          )}

          {section.callout && (
            <div className="flex items-start gap-2.5 rounded-xl bg-[#F05138]/10 border border-[#F05138]/25 p-3.5 text-xs sm:text-sm text-[#7a2315] dark:text-[#ffd6ce] leading-relaxed">
              <Lightbulb className="w-4 h-4 text-[#F05138] shrink-0 mt-0.5" />
              <div>
                <InlineFormattedText text={section.callout} />
              </div>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}
