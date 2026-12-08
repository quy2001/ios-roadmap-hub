import {
  CheckCircle2,
  Circle,
  PlayCircle,
  Clock,
  ArrowRight,
  Compass,
  Sparkles,
  Rocket,
} from 'lucide-react';
import type { RoadmapPhase, RoadmapTopic, TopicStatus } from '../../types/roadmap';

interface RoadmapMapViewProps {
  phases: RoadmapPhase[];
  topicsById: Record<string, RoadmapTopic>;
  filteredTopicIds: Set<string>;
  statuses: Record<string, TopicStatus>;
  totalTopicsCount: number;
  completedCount: number;
  onSelectTopic: (topicId: string) => void;
  onOpenCapstones: () => void;
}

const TRACK_LABELS: Record<RoadmapTopic['track'], { label: string; className: string }> = {
  core: {
    label: 'Core Swift',
    className: 'text-[#F05138] dark:text-[#FF694F] bg-[#F05138]/10 border-[#F05138]/25',
  },
  swiftui: {
    label: 'SwiftUI',
    className: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/25',
  },
  uikit: {
    label: 'UIKit',
    className: 'text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 border-indigo-500/25',
  },
  architecture: {
    label: 'Architecture',
    className: 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/25',
  },
  production: {
    label: 'Production',
    className: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  },
};

export function RoadmapMapView({
  phases,
  topicsById,
  filteredTopicIds,
  statuses,
  totalTopicsCount,
  completedCount,
  onSelectTopic,
  onOpenCapstones,
}: RoadmapMapViewProps) {
  const percent = totalTopicsCount > 0 ? Math.round((completedCount / totalTopicsCount) * 100) : 0;

  const nextTopic = phases
    .flatMap((p) => p.topicIds)
    .map((id) => topicsById[id])
    .find((t) => t && statuses[t.id] !== 'completed');

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* Swift.org-inspired Hero Banner */}
      <div className="rounded-3xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-gradient-to-br from-[#F05138]/12 via-[#FA7343]/5 to-white dark:to-[#1d1d1f] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-[#F05138]/12 text-[#F05138] dark:text-[#FF694F] border border-[#F05138]/25">
              <Compass className="w-3.5 h-3.5" />
              Lộ trình 12 giai đoạn từ ios.pdf • Bỏ Objective-C • Cầu nối Flutter → iOS
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1d1d1f] dark:text-[#f5f5f7] tracking-tight">
              Học lập trình iOS chuẩn thực chiến
            </h1>
            <p className="text-sm sm:text-base text-[#424245] dark:text-[#a1a1a6] leading-relaxed">
              Tổng hợp cô đọng theo phong cách tài liệu Swift.org, Apple Developer Docs, WWDC và các vấn đề thực tế mà kỹ sư iOS hay gặp. Mỗi bài gồm bài giảng tường thuật, so sánh Flutter/Dart, code chuẩn vs anti-pattern, Bug-Hunt và Xcode Lab.
            </p>
          </div>

          <div className="flex flex-col gap-3 min-w-[240px] rounded-2xl bg-white/90 dark:bg-[#161618]/90 border border-[#e5e5ea] dark:border-[#2c2c30] p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#424245] dark:text-[#d1d1d6]">
              <span>Tiến độ lộ trình</span>
              <span className="text-[#F05138] dark:text-[#FF694F]">
                {completedCount}/{totalTopicsCount} bài ({percent}%)
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-[#e5e5ea] dark:bg-[#2c2c30] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#FA7343] via-[#F05138] to-emerald-500 transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {nextTopic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(nextTopic.id)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#F05138] hover:bg-[#D9432B] text-white transition-colors cursor-pointer shadow-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Học tiếp
                </button>
              )}
              <button
                type="button"
                onClick={onOpenCapstones}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[#d2d2d7] dark:border-[#323236] hover:border-[#F05138]/50 text-[#1d1d1f] dark:text-[#f5f5f7] transition-colors cursor-pointer"
              >
                <Rocket className="w-3.5 h-3.5 text-[#F05138]" />
                3 Dự án thực hành
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 12 Phases vertical roadmap */}
      <div className="relative space-y-6">
        {phases.map((phase) => {
          const visibleTopics = phase.topicIds
            .map((id) => topicsById[id])
            .filter((t): t is RoadmapTopic => Boolean(t && filteredTopicIds.has(t.id)));

          if (visibleTopics.length === 0) return null;

          const phaseCompleted = phase.topicIds.filter(
            (id) => statuses[id] === 'completed'
          ).length;

          return (
            <div
              key={phase.id}
              className="rounded-3xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] p-5 sm:p-6 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-3 border-b border-[#f0f0f3] dark:border-[#2c2c30]">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-xl bg-[#F05138]/12 text-[#F05138] dark:text-[#FF694F] font-bold text-xs">
                      {phase.order}
                    </span>
                    <h2 className="text-lg sm:text-xl font-bold text-[#1d1d1f] dark:text-[#f5f5f7]">
                      {phase.title}
                    </h2>
                    <span className="hidden sm:inline text-xs font-mono text-[#8e8e93]">
                      ({phase.englishTitle})
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#6e6e73] dark:text-[#a1a1a6] mt-1">
                    {phase.description}
                  </p>
                </div>

                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#f5f5f7] dark:bg-[#2a2a2e] text-[#424245] dark:text-[#d1d1d6] self-start">
                  {phaseCompleted}/{phase.topicIds.length} hoàn thành
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {visibleTopics.map((topic) => {
                  const status = statuses[topic.id] ?? 'not_started';
                  const trackCfg = TRACK_LABELS[topic.track];
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => onSelectTopic(topic.id)}
                      className={`text-left rounded-2xl border p-4 transition-all group cursor-pointer flex flex-col justify-between gap-3 ${
                        status === 'completed'
                          ? 'border-emerald-500/35 bg-emerald-500/5 hover:border-emerald-500/60'
                          : status === 'in_progress'
                            ? 'border-[#F05138]/40 bg-[#F05138]/5 hover:border-[#F05138]/75'
                            : 'border-[#e5e5ea] dark:border-[#2c2c30] bg-[#f9f9fb] dark:bg-[#161618] hover:border-[#F05138]/55'
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${trackCfg.className}`}
                          >
                            {trackCfg.label}
                          </span>
                          {status === 'completed' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          ) : status === 'in_progress' ? (
                            <PlayCircle className="w-4 h-4 text-[#F05138] shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#d2d2d7] dark:text-[#3a3a3f] shrink-0" />
                          )}
                        </div>

                        <div>
                          <h3 className="font-semibold text-sm sm:text-base text-[#1d1d1f] dark:text-[#f5f5f7] group-hover:text-[#F05138] dark:group-hover:text-[#FF694F] transition-colors">
                            {topic.title}
                          </h3>
                          <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] line-clamp-2 mt-1">
                            {topic.summary}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-[#6e6e73] dark:text-[#8e8e93] pt-2 border-t border-[#e5e5ea]/70 dark:border-[#2c2c30]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />~{topic.estimatedMinutes} phút
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#F05138] dark:text-[#FF694F] font-medium group-hover:translate-x-0.5 transition-transform">
                          Mở bài học
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] bg-[#f5f5f7] dark:bg-[#161618] rounded-xl px-3.5 py-2 border border-[#e5e5ea] dark:border-[#2c2c30]">
                <strong className="text-[#1d1d1f] dark:text-[#f5f5f7]">Mục tiêu đầu ra: </strong>
                {phase.milestoneSummary}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
