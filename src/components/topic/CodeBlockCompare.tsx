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
    <div className="rounded-2xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h4 className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] text-base">
            {example.title}
          </h4>
          <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mt-0.5">
            {example.context}
          </p>
        </div>

        {example.badCode && (
          <div className="inline-flex rounded-xl p-1 bg-[#f5f5f7] dark:bg-[#161618] border border-[#e5e5ea] dark:border-[#2c2c30] self-start">
            <button
              type="button"
              onClick={() => setMode('good')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                mode === 'good'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white'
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
                  : 'text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white'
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

      <div className="bg-[#f5f5f7] dark:bg-[#161618] rounded-xl p-4 border border-[#e5e5ea] dark:border-[#2c2c30]">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73] dark:text-[#8e8e93] mb-2">
          Giải thích điểm mấu chốt
        </p>
        <ul className="space-y-1.5 text-sm text-[#3a3a3c] dark:text-[#d1d1d6]">
          {example.explanation.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-[#F05138] font-bold mt-0.5">•</span>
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
