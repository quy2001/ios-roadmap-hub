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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Dự án thực hành tổng hợp"
    >
      <div className="w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] p-6 space-y-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#e5e5ea] dark:border-[#2c2c30] pb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-[#F05138]/12 text-[#F05138]">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#1d1d1f] dark:text-[#f5f5f7]">
                3 Dự án Thực hành Tổng hợp (Capstone Labs)
              </h2>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                Áp dụng kiến thức từ roadmap vào 3 ứng dụng iOS thật trên Xcode
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-[#f5f5f7] dark:hover:bg-[#2a2a2e] text-[#6e6e73] cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-5">
          {projects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-[#f9f9fb] dark:bg-[#161618] p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#F05138] dark:text-[#FF694F]">
                    {project.level === 'beginner'
                      ? 'Mốc 1: Nền tảng (Giai đoạn 1–3)'
                      : project.level === 'intermediate'
                        ? 'Mốc 2: Trung cấp (Giai đoạn 4–8)'
                        : 'Mốc 3: Production (Giai đoạn 9–12)'}
                  </span>
                  <h3 className="text-lg font-bold text-[#1d1d1f] dark:text-[#f5f5f7] mt-0.5">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">{project.subtitle}</p>
                </div>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#e5e5ea] dark:bg-[#2c2c30] text-[#1d1d1f] dark:text-[#e5e5ea]">
                  Ước lượng: {project.estimatedHours}
                </span>
              </div>

              <p className="text-sm text-[#3a3a3c] dark:text-[#d1d1d6]">{project.description}</p>

              <div className="rounded-xl bg-sky-500/10 border border-sky-500/25 p-3 text-xs sm:text-sm text-sky-900 dark:text-sky-200 flex items-start gap-2">
                <ArrowLeftRight className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <strong>Đối chiếu Flutter:</strong> {project.flutterParallel}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73] mb-2">
                    Tính năng cần xây dựng
                  </h4>
                  <ul className="space-y-1.5 text-[#3a3a3c] dark:text-[#d1d1d6]">
                    {project.features.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#6e6e73] mb-2">
                    Yêu cầu kỹ thuật & Tiêu chuẩn nghiệm thu
                  </h4>
                  <ul className="space-y-1.5 text-[#3a3a3c] dark:text-[#d1d1d6]">
                    {project.deliverables.map((d, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#F05138] font-bold">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#e5e5ea] dark:border-[#2c2c30]">
                <span className="text-xs text-[#6e6e73] inline-flex items-center gap-1 mr-1">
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
                      className="text-xs px-2.5 py-1 rounded-lg bg-white dark:bg-[#1d1d1f] border border-[#d2d2d7] dark:border-[#323236] hover:border-[#F05138] text-[#1d1d1f] dark:text-[#f5f5f7] cursor-pointer"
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
