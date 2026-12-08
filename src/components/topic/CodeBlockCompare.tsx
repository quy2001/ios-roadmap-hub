import { useState } from 'react';
import { AlertTriangle, Sparkles } from 'lucide-react';
import type { CodeExample } from '../../types/roadmap';
import { CodeRenderer } from './CodeRenderer';
import { InlineFormattedText } from './InlineFormattedText';

interface CodeBlockCompareProps {
  example: CodeExample;
  isDark: boolean;
}

export function CodeBlockCompare({ example, isDark }: CodeBlockCompareProps) {
  const [mode, setMode] = useState<'good' | 'bad'>('good');

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-base">
            {example.title}
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
            {example.context}
          </p>
        </div>

        {example.badCode && (
          <div className="inline-flex rounded-xl p-1 bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 self-start">
            <button
              type="button"
              onClick={() => setMode('good')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                mode === 'good'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Chuẩn thực tế
            </button>
            <button
              type="button"
              onClick={() => setMode('bad')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                mode === 'bad'
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              Anti-pattern (Hay sai)
            </button>
          </div>
        )}
      </div>

      {mode === 'bad' && example.badCode ? (
        <div className="space-y-2">
          <div className="text-xs font-medium text-rose-500 dark:text-rose-400 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            Cách viết dễ gây bug / memory leak / khó bảo trì trong dự án thật:
          </div>
          <CodeRenderer code={example.badCode} language={example.language} isDark={isDark} />
        </div>
      ) : (
        <CodeRenderer code={example.goodCode} language={example.language} isDark={isDark} />
      )}

      <div className="bg-slate-50 dark:bg-slate-950/60 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
          Giải thích điểm mấu chốt
        </p>
        <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
          {example.explanation.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-sky-500 font-bold mt-0.5">•</span>
              <span>
                <InlineFormattedText text={item} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
