import { X, Rocket, ArrowLeftRight, CheckCircle2, Layers } from 'lucide-react';
import type { CapstoneProject, RoadmapTopic } from '../../types/roadmap';

interface CapstoneProjectsModalProps {
  isOpen: boolean;
  projects: CapstoneProject[];
  topicsById: Record<string, RoadmapTopic>;
  onClose: () => void;
  onSelectTopic: (topicId: string) => void;
}

export function CapstoneProjectsModal({
  isOpen,
  projects,
  topicsById,
  onClose,
  onSelectTopic,
}: CapstoneProjectsModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Dự án thực hành tổng hợp"
    >
      <div className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/15 text-amber-500">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                3 Dự án Thực hành Tổng hợp (Capstone Labs)
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Áp dụng kiến thức từ roadmap vào 3 ứng dụng iOS thật trên Xcode
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-5">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-sky-500">
                    {project.level === 'beginner'
                      ? 'Mốc 1: Nền tảng (Giai đoạn 1–3)'
                      : project.level === 'intermediate'
                        ? 'Mốc 2: Trung cấp (Giai đoạn 4–8)'
                        : 'Mốc 3: Production (Giai đoạn 9–12)'}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{project.subtitle}</p>
                </div>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  Ước lượng: {project.estimatedHours}
                </span>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300">{project.description}</p>

              <div className="rounded-xl bg-sky-500/10 border border-sky-500/25 p-3 text-xs sm:text-sm text-sky-900 dark:text-sky-200 flex items-start gap-2">
                <ArrowLeftRight className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <strong>Đối chiếu Flutter:</strong> {project.flutterParallel}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Tính năng cần xây dựng
                  </h4>
                  <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
                    {project.features.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Yêu cầu kỹ thuật & Tiêu chuẩn nghiệm thu
                  </h4>
                  <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
                    {project.deliverables.map((d, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-sky-500 font-bold">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-500 inline-flex items-center gap-1 mr-1">
                  <Layers className="w-3.5 h-3.5" />
                  Bài học liên quan:
                </span>
                {project.relatedTopicIds.map((id) => {
                  const topic = topicsById[id];
                  if (!topic) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        onSelectTopic(id);
                        onClose();
                      }}
                      className="text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-sky-500 text-slate-700 dark:text-slate-200 cursor-pointer"
                    >
                      {topic.title}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
