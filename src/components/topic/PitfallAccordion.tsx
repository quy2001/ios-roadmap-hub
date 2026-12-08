import { useState } from 'react';
import { Flame, ChevronDown, MessageSquare, ShieldCheck, AlertOctagon } from 'lucide-react';
import type { RealWorldPitfall } from '../../types/roadmap';

interface PitfallAccordionProps {
  pitfalls: RealWorldPitfall[];
}

export function PitfallAccordion({ pitfalls }: PitfallAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="space-y-3">
      {pitfalls.map((pitfall, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="rounded-2xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-[#f5f5f7] dark:hover:bg-[#242428] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <span className="p-2 rounded-xl bg-[#F05138]/12 text-[#F05138] dark:text-[#FF694F] shrink-0">
                  <Flame className="w-4 h-4" />
                </span>
                <div>
                  <h4 className="font-semibold text-sm sm:text-base text-[#1d1d1f] dark:text-[#f5f5f7]">
                    {pitfall.title}
                  </h4>
                  <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] line-clamp-1 mt-0.5">
                    Triệu chứng: {pitfall.symptom}
                  </p>
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-[#8e8e93] shrink-0 transition-transform ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="px-4 pb-4 pt-1 border-t border-[#f0f0f3] dark:border-[#2c2c30] space-y-3 text-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  <div className="rounded-xl bg-rose-500/5 border border-rose-500/20 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-rose-500 mb-1">
                      <AlertOctagon className="w-3.5 h-3.5" />
                      Triệu chứng & Nguyên nhân
                    </div>
                    <p className="text-[#3a3a3c] dark:text-[#d1d1d6] text-xs sm:text-sm leading-relaxed">
                      <strong className="text-[#1d1d1f] dark:text-white">Triệu chứng:</strong> {pitfall.symptom}
                    </p>
                    <p className="text-[#3a3a3c] dark:text-[#d1d1d6] text-xs sm:text-sm leading-relaxed mt-1.5">
                      <strong className="text-[#1d1d1f] dark:text-white">Gốc rễ:</strong> {pitfall.rootCause}
                    </p>
                  </div>

                  <div className="rounded-xl bg-emerald-500/5 border border-emerald-500/20 p-3">
                    <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-500 mb-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Giải pháp chuẩn Production
                    </div>
                    <p className="text-[#3a3a3c] dark:text-[#d1d1d6] text-xs sm:text-sm leading-relaxed">
                      {pitfall.solution}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#f5f5f7] dark:bg-[#161618] border border-[#e5e5ea] dark:border-[#2c2c30] p-3 flex items-start gap-2.5">
                  <MessageSquare className="w-4 h-4 text-[#F05138] shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-[#424245] dark:text-[#d1d1d6]">
                    <span className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
                      Cộng đồng dev iOS hay trao đổi:{' '}
                    </span>
                    {pitfall.discussionNote}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
