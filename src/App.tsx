import { useMemo, useState } from 'react';
import { ROADMAP_PHASES, ALL_TOPICS, TOPICS_BY_ID, CAPSTONE_PROJECTS } from './data';
import { useLearningProgress } from './hooks/useLearningProgress';
import { useTopicFilter } from './hooks/useSearch';
import type { TopicTrack } from './types/roadmap';
import { AppShell } from './components/layout/AppShell';
import { Sidebar } from './components/layout/Sidebar';
import { RoadmapMapView } from './components/roadmap/RoadmapMapView';
import { TopicDetailView } from './components/topic/TopicDetailView';
import { CapstoneProjectsModal } from './components/projects/CapstoneProjectsModal';

export function App() {
  const {
    progress,
    setTopicStatus,
    recordQuizScore,
    markBugHuntSolved,
    toggleLabStep,
    updateNote,
    toggleTheme,
    toggleFlutterBridge,
    exportProgress,
    importProgress,
  } = useLearningProgress();

  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [trackFilter, setTrackFilter] = useState<TopicTrack | 'all'>('all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCapstonesOpen, setIsCapstonesOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const filteredTopics = useTopicFilter(ALL_TOPICS, searchQuery, trackFilter);
  const filteredTopicIds = useMemo(
    () => new Set(filteredTopics.map((t) => t.id)),
    [filteredTopics]
  );

  const activeTopic = activeTopicId ? TOPICS_BY_ID[activeTopicId] : undefined;
  const activePhase = activeTopic
    ? ROADMAP_PHASES.find((p) => p.id === activeTopic.phaseId)
    : undefined;

  const activeIndex = activeTopic
    ? ALL_TOPICS.findIndex((t) => t.id === activeTopic.id)
    : -1;
  const prevTopic = activeIndex > 0 ? ALL_TOPICS[activeIndex - 1] : undefined;
  const nextTopic =
    activeIndex >= 0 && activeIndex < ALL_TOPICS.length - 1
      ? ALL_TOPICS[activeIndex + 1]
      : undefined;

  const completedCount = useMemo(
    () => ALL_TOPICS.filter((t) => progress.statuses[t.id] === 'completed').length,
    [progress.statuses]
  );

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleSelectTopic = (topicId: string) => {
    setActiveTopicId(topicId);
    if (!progress.statuses[topicId] || progress.statuses[topicId] === 'not_started') {
      setTopicStatus(topicId, 'in_progress');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExport = () => {
    const json = exportProgress();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ios-roadmap-progress.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Đã xuất file tiến độ học tập!');
  };

  const handleImport = (jsonText: string) => {
    const ok = importProgress(jsonText);
    showToast(ok ? 'Đã nhập tiến độ thành công!' : 'File JSON không hợp lệ.');
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim() && activeTopicId) {
      setActiveTopicId(null);
    }
  };

  const handleTrackChange = (track: TopicTrack | 'all') => {
    setTrackFilter(track);
    if (activeTopicId) {
      setActiveTopicId(null);
    }
  };

  return (
    <AppShell
      searchQuery={searchQuery}
      trackFilter={trackFilter}
      isDark={progress.theme === 'dark'}
      showFlutterBridge={progress.showFlutterBridge}
      onChangeSearch={handleSearchChange}
      onChangeTrack={handleTrackChange}
      onToggleTheme={toggleTheme}
      onToggleFlutterBridge={toggleFlutterBridge}
      onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      onOpenCapstones={() => setIsCapstonesOpen(true)}
      onExportProgress={handleExport}
      onImportProgress={handleImport}
      sidebar={
        <Sidebar
          phases={ROADMAP_PHASES}
          topicsById={TOPICS_BY_ID}
          activeTopicId={activeTopicId}
          statuses={progress.statuses}
          isOpenMobile={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
          onSelectHome={() => setActiveTopicId(null)}
          onSelectTopic={handleSelectTopic}
        />
      }
    >
      {activeTopic && activePhase ? (
        <TopicDetailView
          topic={activeTopic}
          phase={activePhase}
          status={progress.statuses[activeTopic.id] ?? 'not_started'}
          showFlutterBridge={progress.showFlutterBridge}
          isDark={progress.theme === 'dark'}
          solvedBugHunt={!!progress.solvedBugHunts[activeTopic.id]}
          checkedLabSteps={progress.checkedLabSteps[activeTopic.id] ?? {}}
          quizScore={progress.quizScores[activeTopic.id]}
          note={progress.notes[activeTopic.id] ?? ''}
          prevTopic={prevTopic}
          nextTopic={nextTopic}
          onBackToMap={() => setActiveTopicId(null)}
          onSelectTopic={handleSelectTopic}
          onChangeStatus={(s) => setTopicStatus(activeTopic.id, s)}
          onSolveBugHunt={() => markBugHuntSolved(activeTopic.id)}
          onToggleLabStep={(stepIdx) => toggleLabStep(activeTopic.id, stepIdx)}
          onRecordQuizScore={(score, total) => recordQuizScore(activeTopic.id, score, total)}
          onUpdateNote={(val) => updateNote(activeTopic.id, val)}
        />
      ) : filteredTopics.length === 0 ? (
        <div className="max-w-xl mx-auto text-center py-20 space-y-3">
          <p className="text-lg font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
            Không tìm thấy bài học phù hợp
          </p>
          <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
            Thử từ khóa khác (ví dụ: ARC, SwiftUI, Riverpod, URLSession, TestFlight) hoặc bỏ bộ lọc track.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setTrackFilter('all');
            }}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-[#F05138] hover:bg-[#D9432B] text-white cursor-pointer"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <RoadmapMapView
          phases={ROADMAP_PHASES}
          topicsById={TOPICS_BY_ID}
          filteredTopicIds={filteredTopicIds}
          statuses={progress.statuses}
          totalTopicsCount={ALL_TOPICS.length}
          completedCount={completedCount}
          onSelectTopic={handleSelectTopic}
          onOpenCapstones={() => setIsCapstonesOpen(true)}
        />
      )}

      <CapstoneProjectsModal
        isOpen={isCapstonesOpen}
        projects={CAPSTONE_PROJECTS}
        topicsById={TOPICS_BY_ID}
        onClose={() => setIsCapstonesOpen(false)}
        onSelectTopic={handleSelectTopic}
      />

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold shadow-lg">
          {toast}
        </div>
      )}
    </AppShell>
  );
}

export default App;
