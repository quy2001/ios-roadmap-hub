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
    <div className="flex flex-col h-full bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-800">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            onSelectHome();
            onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold shadow-sm">
            iOS
          </div>
          <div>
            <div className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors">
              iOS Roadmap Hub
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              12 Giai đoạn • Swift Native
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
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
              ? 'bg-sky-500/15 text-sky-500 border border-sky-500/30'
              : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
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
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
                  {phase.order}. {phase.title}
                </span>
                <span className="text-[10px] font-mono text-slate-400 shrink-0 ml-1">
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
                          ? 'bg-sky-500 text-white font-semibold'
                          : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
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
                            isActive ? 'text-white' : 'text-sky-500'
                          }`}
                        />
                      ) : (
                        <Circle
                          className={`w-3.5 h-3.5 shrink-0 ${
                            isActive ? 'text-white/80' : 'text-slate-300 dark:text-slate-700'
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
            className="flex-1 bg-slate-950/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
        </div>
      )}
    </>
  );
}
