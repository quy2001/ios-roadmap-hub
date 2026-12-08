import { useState, useEffect } from 'react';
import { Bug, CheckCircle2, XCircle, Wrench, Lightbulb, Square, CheckSquare } from 'lucide-react';
import type { BugHuntExercise, XcodeLab } from '../../types/roadmap';
import { CodeRenderer } from './CodeRenderer';
import { InlineFormattedText } from './InlineFormattedText';

interface PracticePanelProps {
  topicId: string;
  bugHunt: BugHuntExercise;
  xcodeLab: XcodeLab;
  isSolved: boolean;
  checkedSteps: Record<number, boolean>;
  isDark: boolean;
  onSolveBugHunt: () => void;
  onToggleLabStep: (stepIndex: number) => void;
}

export function PracticePanel({
  topicId,
  bugHunt,
  xcodeLab,
  isSolved,
  checkedSteps,
  isDark,
  onSolveBugHunt,
  onToggleLabStep,
}: PracticePanelProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    setSelectedOption(null);
    setShowHint(false);
  }, [topicId]);

  const activeOption = bugHunt.options.find((o) => o.id === selectedOption);

  const handleSelect = (optionId: string, isCorrect: boolean) => {
    setSelectedOption(optionId);
    if (isCorrect) {
      onSolveBugHunt();
    }
  };

  const completedStepsCount = xcodeLab.steps.filter((_, i) => checkedSteps[i]).length;

  return (
    <div className="space-y-6">
      {/* Bug Hunt Interactive Challenge */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-rose-500/15 text-rose-500">
              <Bug className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                Thực hành 1: Bug-Hunt ngay trên trình duyệt
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Đọc kỹ đoạn code dưới đây và chọn phương án xử lý chính xác
              </p>
            </div>
          </div>
          {isSolved && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Đã giải đúng
            </span>
          )}
        </div>

        <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{bugHunt.prompt}</p>

        <CodeRenderer code={bugHunt.buggyCode} language="swift" isDark={isDark} showCopy={false} />

        <div className="space-y-2">
          {bugHunt.options.map((opt) => {
            const isPicked = selectedOption === opt.id;
            let borderClass =
              'border-slate-200 dark:border-slate-800 hover:border-sky-500/50 bg-slate-50 dark:bg-slate-950/50';
            if (isPicked) {
              borderClass = opt.isCorrect
                ? 'border-emerald-500 bg-emerald-500/10'
                : 'border-rose-500 bg-rose-500/10';
            }

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelect(opt.id, opt.isCorrect)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all text-sm cursor-pointer flex items-start gap-3 ${borderClass}`}
              >
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 shrink-0 mt-0.5">
                  {opt.id.toUpperCase()}
                </span>
                <span className="text-slate-800 dark:text-slate-200">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {activeOption && (
          <div
            className={`rounded-xl p-4 border text-sm flex items-start gap-3 ${
              activeOption.isCorrect
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-900 dark:text-rose-200'
            }`}
          >
            {activeOption.isCorrect ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
            )}
            <div>
              <p className="font-semibold mb-1">
                {activeOption.isCorrect ? 'Chính xác!' : 'Chưa chuẩn — thử lại nhé:'}
              </p>
              <p className="leading-relaxed opacity-95">{activeOption.explanation}</p>
            </div>
          </div>
        )}
      </div>

      {/* Xcode Mini-Lab */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-sky-500/15 text-sky-500">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                Thực hành 2: Xcode Mini-Lab — {xcodeLab.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">{xcodeLab.goal}</p>
            </div>
          </div>
          <span className="text-xs font-medium text-sky-500 bg-sky-500/10 px-2.5 py-1 rounded-full self-start">
            {completedStepsCount}/{xcodeLab.steps.length} bước
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Các bước thực hiện trên Xcode (Click để đánh dấu)
          </p>
          {xcodeLab.steps.map((step, idx) => {
            const checked = !!checkedSteps[idx];
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onToggleLabStep(idx)}
                className={`w-full flex items-start gap-3 p-3 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                  checked
                    ? 'bg-emerald-500/5 border-emerald-500/30 text-slate-500 dark:text-slate-400 line-through'
                    : 'bg-slate-50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500/40'
                }`}
              >
                {checked ? (
                  <CheckSquare className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                )}
                <span>
                  <strong className="font-semibold mr-1">Bước {idx + 1}:</strong>
                  <InlineFormattedText text={step} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-4 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Tiêu chí đạt (Acceptance Criteria)
          </p>
          <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300">
            {xcodeLab.acceptanceCriteria.map((item, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-500 hover:text-amber-400 cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            {showHint ? 'Ẩn gợi ý triển khai' : 'Xem gợi ý triển khai'}
          </button>
          {showHint && (
            <div className="mt-2 rounded-xl bg-amber-500/10 border border-amber-500/25 p-3 text-sm text-amber-900 dark:text-amber-200">
              {xcodeLab.hint}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
