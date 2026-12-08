import { StickyNote } from 'lucide-react';

interface PersonalNotesProps {
  note: string;
  onChange: (value: string) => void;
}

export function PersonalNotes({ note, onChange }: PersonalNotesProps) {
  return (
    <div className="rounded-2xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <StickyNote className="w-4 h-4 text-[#F05138]" />
          <h4 className="font-semibold text-sm text-[#1d1d1f] dark:text-[#f5f5f7]">
            Ghi chú cá nhân cho bài học này
          </h4>
        </div>
        <span className="text-[11px] text-[#8e8e93]">Tự động lưu trên trình duyệt</span>
      </div>
      <textarea
        value={note}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        placeholder="Ghi lại những điểm bạn cần nhớ, câu hỏi phỏng vấn hoặc đoạn code mẫu của riêng bạn..."
        className="w-full rounded-xl border border-[#d2d2d7] dark:border-[#2c2c30] bg-[#f9f9fb] dark:bg-[#161618] p-3 text-sm text-[#1d1d1f] dark:text-[#f5f5f7] placeholder:text-[#8e8e93] focus:outline-none focus:ring-2 focus:ring-[#F05138]/40 focus:border-[#F05138]"
      />
    </div>
  );
}
