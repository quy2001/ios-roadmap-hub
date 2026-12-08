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
          className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <span className="p-2 rounded-xl bg-sky-500/15 text-sky-500 shrink-0 mt-0.5">
              <BookText className="w-4 h-4" />
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
              {section.heading}
            </h3>
          </div>

          <div className="space-y-3 text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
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
            <div className="flex items-start gap-2.5 rounded-xl bg-sky-500/10 border border-sky-500/25 p-3.5 text-xs sm:text-sm text-sky-900 dark:text-sky-200 leading-relaxed">
              <Lightbulb className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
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
