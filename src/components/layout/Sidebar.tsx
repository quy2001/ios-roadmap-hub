import { CheckCircle2, Circle, Compass, PlayCircle, X } from 'lucide-react';
import type { RoadmapPhase, RoadmapTopic, TopicStatus } from '../../types/roadmap';

interface SidebarProps {
  phases: RoadmapPhase[];
  topicsById: Record<string, RoadmapTopic>;
  activeTopicId: string | null;
  statuses: Record<string, TopicStatus>;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onSelectHome: () => void;
  onSelectTopic: (topicId: string) => void;
}

export function Sidebar({
  phases,
  topicsById,
  activeTopicId,
  statuses,
  isOpenMobile,
  onCloseMobile,
  onSelectHome,
  onSelectTopic,
}: SidebarProps) {
  const content = (
    <div className="flex flex-col h-full bg-white dark:bg-[#161618] border-r border-[#e5e5ea] dark:border-[#2c2c30]">
      <div className="p-4 border-b border-[#e5e5ea] dark:border-[#2c2c30] flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            onSelectHome();
            onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F05138] to-[#B91C1C] flex items-center justify-center text-white font-bold shadow-sm shadow-[#F05138]/30 overflow-hidden">
            <svg viewBox="0 0 24 24" className="w-7 h-7" aria-label="Spider-Man logo" role="img">
              {/* Subtle web lines radiating from center */}
              <g stroke="#1d1d1f" strokeWidth="0.75" strokeOpacity="0.45" fill="none">
                <line x1="12" y1="1" x2="12" y2="23" />
                <line x1="1" y1="12.5" x2="23" y2="12.5" />
                <line x1="3" y1="3.5" x2="21" y2="21.5" />
                <line x1="21" y1="3.5" x2="3" y2="21.5" />
                <circle cx="12" cy="12.5" r="5" />
                <circle cx="12" cy="12.5" r="9.5" />
              </g>
              {/* Iconic Spider-Man angled eyes */}
              <path
                d="M3.6 8.8 C5.5 7.9, 8.9 9.5, 10.8 12.7 C8.2 14.1, 4.6 13.0, 3.6 8.8 Z"
                fill="#FFFFFF"
                stroke="#1d1d1f"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <path
                d="M20.4 8.8 C18.5 7.9, 15.1 9.5, 13.2 12.7 C15.8 14.1, 19.4 13.0, 20.4 8.8 Z"
                fill="#FFFFFF"
                stroke="#1d1d1f"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <div className="font-bold text-sm text-[#1d1d1f] dark:text-[#f5f5f7] group-hover:text-[#F05138] transition-colors">
              iOS Roadmap Hub
            </div>
            <div className="text-[11px] text-[#6e6e73] dark:text-[#a1a1a6]">
              12 Giai đoạn • Swift Native
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg hover:bg-[#f5f5f7] dark:hover:bg-[#242428] text-[#6e6e73] cursor-pointer"
          aria-label="Đóng menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-3">
        <button
          type="button"
          onClick={() => {
            onSelectHome();
            onCloseMobile();
          }}
          className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            activeTopicId === null
              ? 'bg-[#F05138]/12 text-[#F05138] dark:text-[#FF694F] border border-[#F05138]/30'
              : 'text-[#424245] dark:text-[#d1d1d6] hover:bg-[#f5f5f7] dark:hover:bg-[#242428]'
          }`}
        >
          <Compass className="w-4 h-4" />
          Sơ đồ tổng quan Roadmap
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-6 space-y-4">
        {phases.map((phase) => {
          const completed = phase.topicIds.filter((id) => statuses[id] === 'completed').length;
          return (
            <div key={phase.id} className="space-y-1">
              <div className="flex items-center justify-between px-2 py-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#6e6e73] dark:text-[#8e8e93] truncate">
                  {phase.order}. {phase.title}
                </span>
                <span className="text-[10px] font-mono text-[#8e8e93] shrink-0 ml-1">
                  {completed}/{phase.topicIds.length}
                </span>
              </div>

              <div className="space-y-0.5">
                {phase.topicIds.map((topicId) => {
                  const topic = topicsById[topicId];
                  if (!topic) return null;
                  const status = statuses[topicId] ?? 'not_started';
                  const isActive = activeTopicId === topicId;

                  return (
                    <button
                      key={topicId}
                      type="button"
                      onClick={() => {
                        onSelectTopic(topicId);
                        onCloseMobile();
                      }}
                      className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-left text-xs transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#F05138] text-white font-semibold shadow-xs'
                          : 'text-[#424245] dark:text-[#d1d1d6] hover:bg-[#f5f5f7] dark:hover:bg-[#242428]'
                      }`}
                    >
                      {status === 'completed' ? (
                        <CheckCircle2
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-white' : 'text-emerald-500'
                          }`}
                        />
                      ) : status === 'in_progress' ? (
                        <PlayCircle
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-white' : 'text-[#F05138]'
                          }`}
                        />
                      ) : (
                        <Circle
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-white/80' : 'text-[#c7c7cc] dark:text-[#48484a]'
                          }`}
                        />
                      )}
                      <span className="truncate">{topic.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-72 shrink-0 h-screen sticky top-0">{content}</aside>
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-72 h-full">{content}</div>
          <div
            className="flex-1 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
        </div>
      )}
    </>
  );
}
