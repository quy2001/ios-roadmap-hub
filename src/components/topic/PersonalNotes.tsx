import { StickyNote } from 'lucide-react';

interface PersonalNotesProps {
  note: string;
  onChange: (value: string) => void;
}

export function PersonalNotes({ note, onChange }: PersonalNotesProps) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <StickyNote className="w-4 h-4 text-amber-500" />
          <h4 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
            Ghi chú cá nhân cho bài học này
          </h4>
        </div>
        <span className="text-[11px] text-slate-400">Tự động lưu trên trình duyệt</span>
      </div>
      <textarea
        value={note}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        placeholder="Ghi lại những điểm bạn cần nhớ, câu hỏi phỏng vấn hoặc đoạn code mẫu của riêng bạn..."
        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3 text-sm text-slate-800 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
      />
    </div>
  );
}
