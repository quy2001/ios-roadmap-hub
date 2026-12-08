import { ArrowLeftRight, AlertCircle } from 'lucide-react';
import type { FlutterBridge } from '../../types/roadmap';

interface FlutterBridgeCardProps {
  bridge: FlutterBridge;
}

export function FlutterBridgeCard({ bridge }: FlutterBridgeCardProps) {
  return (
    <div className="rounded-2xl border border-sky-500/30 bg-gradient-to-br from-sky-500/10 via-indigo-500/5 to-transparent p-5 space-y-3">
      <div className="flex items-center gap-2.5">
        <div className="p-2 rounded-xl bg-sky-500/15 text-sky-400">
          <ArrowLeftRight className="w-4 h-4" />
        </div>
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-500 dark:text-sky-400">
            Cầu nối tư duy: Flutter / Dart → iOS / Swift
          </span>
          <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm sm:text-base">
            Tương đương trong Flutter: {bridge.equivalent}
          </h4>
        </div>
      </div>

      <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
        {bridge.keyDifferences.map((diff, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="text-sky-500 font-semibold mt-0.5">→</span>
            <span>{diff}</span>
          </li>
        ))}
      </ul>

      <div className="flex items-start gap-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 p-3 text-xs sm:text-sm text-amber-800 dark:text-amber-200">
        <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold">Bẫy hay gặp khi chuyển từ Flutter: </span>
          {bridge.gotchaFromFlutter}
        </div>
      </div>
    </div>
  );
}
