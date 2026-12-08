import { useState, useEffect } from 'react';
import { HelpCircle, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import type { QuizQuestion } from '../../types/roadmap';

interface QuizPanelProps {
  topicId: string;
  questions: QuizQuestion[];
  savedScore?: { score: number; total: number };
  onRecordScore: (score: number, total: number) => void;
}

export function QuizPanel({
  topicId,
  questions,
  savedScore,
  onRecordScore,
}: QuizPanelProps) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
  }, [topicId]);

  const handleChoose = (qIdx: number, optIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleSubmit = () => {
    const score = questions.reduce(
      (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
      0
    );
    setSubmitted(true);
    onRecordScore(score, questions.length);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const allAnswered = Object.keys(answers).length === questions.length;
  const currentScore = questions.reduce(
    (acc, q, idx) => (answers[idx] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-400">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-semibold text-slate-900 dark:text-slate-100">
              Kiểm tra nhanh kiến thức cốt lõi
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Trả lời các câu hỏi tình huống thực tế trước khi chuyển bài tiếp theo
            </p>
          </div>
        </div>
        {savedScore && (
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
            Điểm gần nhất: {savedScore.score}/{savedScore.total}
          </span>
        )}
      </div>

      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const picked = answers[qIdx];
          return (
            <div
              key={qIdx}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-3"
            >
              <p className="font-medium text-sm sm:text-base text-slate-900 dark:text-slate-100">
                <span className="text-sky-500 font-bold mr-1.5">Câu {qIdx + 1}:</span>
                {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const isSelected = picked === optIdx;
                  const isCorrect = q.correctIndex === optIdx;

                  let style =
                    'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-sky-500/50';
                  if (submitted) {
                    if (isCorrect) {
                      style = 'border-emerald-500 bg-emerald-500/10';
                    } else if (isSelected && !isCorrect) {
                      style = 'border-rose-500 bg-rose-500/10';
                    }
                  } else if (isSelected) {
                    style = 'border-sky-500 bg-sky-500/10';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleChoose(qIdx, optIdx)}
                      disabled={submitted}
                      className={`w-full text-left p-3 rounded-xl border text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <span className="text-slate-800 dark:text-slate-200">{opt}</span>
                      {submitted && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      )}
                      {submitted && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 rounded-lg p-3 border border-slate-200 dark:border-slate-800">
                  <span className="font-semibold text-sky-500">Giải thích: </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-3 pt-1">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-sky-500 hover:bg-sky-600 disabled:opacity-40 disabled:cursor-not-allowed text-white transition-colors cursor-pointer"
          >
            Kiểm tra đáp án ({Object.keys(answers).length}/{questions.length})
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Kết quả: {currentScore}/{questions.length} câu đúng
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Làm lại
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
