import { useState } from 'react';
import { Highlight, themes } from 'prism-react-renderer';
import { Check, Copy } from 'lucide-react';
import type { CodeExample } from '../../types/roadmap';

interface CodeRendererProps {
  code: string;
  language?: CodeExample['language'];
  isDark: boolean;
  caption?: string;
  showCopy?: boolean;
}

/**
 * Reusable syntax-highlighted code block with line numbers and clipboard copy.
 */
export function CodeRenderer({
  code,
  language = 'swift',
  isDark,
  caption,
  showCopy = true,
}: CodeRendererProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const prismLang =
    language === 'swift'
      ? 'swift'
      : language === 'yaml'
        ? 'yaml'
        : language === 'json'
          ? 'json'
          : 'bash';

  return (
    <div className="relative rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-950">
      <div className="flex items-center justify-between px-3 py-2 bg-slate-900/90 border-b border-slate-800 text-xs text-slate-400">
        <div className="flex items-center gap-2 min-w-0">
          <span className="uppercase font-mono tracking-wider text-sky-400 font-semibold">
            {language}
          </span>
          {caption && <span className="truncate text-slate-400">— {caption}</span>}
        </div>
        {showCopy && (
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-slate-800 text-slate-300 transition-colors cursor-pointer shrink-0"
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Đã copy</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        )}
      </div>
      <Highlight
        theme={isDark ? themes.nightOwl : themes.vsDark}
        code={code.trim()}
        language={prismLang}
      >
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre
            className={`${className} p-4 text-[13px] leading-relaxed overflow-x-auto`}
            style={{ ...style, backgroundColor: 'transparent', margin: 0 }}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })} className="table-row">
                <span className="table-cell pr-4 text-right select-none text-slate-600 text-xs w-8">
                  {i + 1}
                </span>
                <span className="table-cell">
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
