import { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  CheckCircle2,
  Circle,
  PlayCircle,
  BookOpen,
  Code2,
  Flame,
  Wrench,
  HelpCircle,
  Link2,
  Layers,
} from 'lucide-react';
import type { RoadmapPhase, RoadmapTopic, TopicStatus } from '../../types/roadmap';
import { FlutterBridgeCard } from './FlutterBridgeCard';
import { ConceptDiagram } from './ConceptDiagram';
import { ConceptNarrativeSection } from './ConceptNarrativeSection';
import { InlineFormattedText } from './InlineFormattedText';
import { CodeBlockCompare } from './CodeBlockCompare';
import { PitfallAccordion } from './PitfallAccordion';
import { PracticePanel } from './PracticePanel';
import { QuizPanel } from './QuizPanel';
import { SourcesList } from './SourcesList';
import { PersonalNotes } from './PersonalNotes';

interface TopicDetailViewProps {
  topic: RoadmapTopic;
  phase: RoadmapPhase;
  status: TopicStatus;
  showFlutterBridge: boolean;
  isDark: boolean;
  solvedBugHunt: boolean;
  checkedLabSteps: Record<number, boolean>;
  quizScore?: { score: number; total: number };
  note: string;
  prevTopic?: RoadmapTopic;
  nextTopic?: RoadmapTopic;
  onBackToMap: () => void;
  onSelectTopic: (topicId: string) => void;
  onChangeStatus: (status: TopicStatus) => void;
  onSolveBugHunt: () => void;
  onToggleLabStep: (stepIndex: number) => void;
  onRecordQuizScore: (score: number, total: number) => void;
  onUpdateNote: (note: string) => void;
}

type DetailTab = 'all' | 'core' | 'examples' | 'pitfalls' | 'practice' | 'sources';

const LEVEL_BADGE: Record<RoadmapTopic['level'], { label: string; className: string }> = {
  beginner: {
    label: 'Nền tảng',
    className: 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30',
  },
  intermediate: {
    label: 'Trung cấp',
    className: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  },
  advanced: {
    label: 'Nâng cao',
    className: 'bg-purple-500/15 text-purple-400 border-purple-500/30',
  },
};

export function TopicDetailView({
  topic,
  phase,
  status,
  showFlutterBridge,
  isDark,
  solvedBugHunt,
  checkedLabSteps,
  quizScore,
  note,
  prevTopic,
  nextTopic,
  onBackToMap,
  onSelectTopic,
  onChangeStatus,
  onSolveBugHunt,
  onToggleLabStep,
  onRecordQuizScore,
  onUpdateNote,
}: TopicDetailViewProps) {
  const [activeTab, setActiveTab] = useState<DetailTab>('all');

  useEffect(() => {
    setActiveTab('all');
  }, [topic.id]);

  const levelBadge = LEVEL_BADGE[topic.level];
  const showSection = (tab: Exclude<DetailTab, 'all'>) =>
    activeTab === 'all' || activeTab === tab;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-16">
      {/* Top breadcrumb & status controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-sky-500 dark:hover:text-sky-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại sơ đồ Roadmap
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-xl p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          {(
            [
              { id: 'not_started', label: 'Chưa học', Icon: Circle },
              { id: 'in_progress', label: 'Đang học', Icon: PlayCircle },
              { id: 'completed', label: 'Đã nắm', Icon: CheckCircle2 },
            ] as const
          ).map(({ id, label, Icon }) => {
            const active = status === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChangeStatus(id)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? id === 'completed'
                      ? 'bg-emerald-500 text-white'
                      : id === 'in_progress'
                        ? 'bg-sky-500 text-white'
                        : 'bg-slate-700 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Header */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-sky-500 bg-sky-500/10 px-2.5 py-1 rounded-full">
            Giai đoạn {phase.order}: {phase.title}
          </span>
          <span className={`px-2.5 py-1 rounded-full border font-medium ${levelBadge.className}`}>
            {levelBadge.label}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400 px-2 py-1">
            <Clock className="w-3.5 h-3.5" />~{topic.estimatedMinutes} phút
          </span>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            {topic.title}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-mono mt-1">
            {topic.englishTitle}
          </p>
        </div>

        <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
          <InlineFormattedText text={topic.summary} />
        </p>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-xs text-slate-500 dark:text-slate-400 mr-1 inline-flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" />
            Mục trong ios.pdf:
          </span>
          {topic.roadmapNodes.map((node) => (
            <span
              key={node}
              className="text-xs px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
            >
              {node}
            </span>
          ))}
        </div>
      </div>

      {/* Section tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {(
          [
            { id: 'all', label: 'Tất cả', Icon: Layers },
            { id: 'core', label: 'Bài giảng & Ý chính', Icon: BookOpen },
            { id: 'examples', label: `Ví dụ (${topic.examples.length})`, Icon: Code2 },
            { id: 'pitfalls', label: `Vấn đề thực tế (${topic.pitfalls.length})`, Icon: Flame },
            { id: 'practice', label: 'Thực hành & Quiz', Icon: Wrench },
            { id: 'sources', label: `Nguồn (${topic.sources.length})`, Icon: Link2 },
          ] as const
        ).map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
              activeTab === id
                ? 'bg-sky-500 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-sky-500/50'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* 1. Narrative guide + Key points + Flutter Bridge + Diagram + Tradeoffs */}
      {showSection('core') && (
        <section className="space-y-4">
          {topic.concepts && topic.concepts.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-sky-500" />
                Bài giảng tường thuật từng bước
              </h2>
              <ConceptNarrativeSection concepts={topic.concepts} isDark={isDark} />
            </div>
          )}

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-3">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-sky-500" />
              {topic.concepts && topic.concepts.length > 0
                ? 'Tóm tắt nhanh để ghi nhớ'
                : 'Ý chính cốt lõi cần nắm'}
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
              {topic.keyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-sky-500/15 text-sky-500 text-xs font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">
                    <InlineFormattedText text={point} />
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {showFlutterBridge && topic.flutterBridge && (
            <FlutterBridgeCard bridge={topic.flutterBridge} />
          )}

          {topic.diagramId && <ConceptDiagram diagramId={topic.diagramId} />}

          {topic.tradeoffs && (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 space-y-3">
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
                {topic.tradeoffs.caption}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      {topic.tradeoffs.headers.map((h) => (
                        <th
                          key={h}
                          className="py-2.5 px-3 font-semibold text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-950/60"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {topic.tradeoffs.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="border-b last:border-0 border-slate-100 dark:border-slate-800/70"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-2.5 px-3 text-slate-700 dark:text-slate-300 ${
                              cIdx === 0 ? 'font-semibold text-slate-900 dark:text-white' : ''
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 2. Production Code Examples */}
      {showSection('examples') && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Code2 className="w-5 h-5 text-emerald-500" />
            Ví dụ thực tế (Code chuẩn vs Anti-pattern)
          </h2>
          {topic.examples.map((ex, idx) => (
            <CodeBlockCompare key={idx} example={ex} isDark={isDark} />
          ))}
        </section>
      )}

      {/* 3. Real-world pitfalls & dev discussions */}
      {showSection('pitfalls') && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-500" />
            Vấn đề thực tế & Tranh luận của lập trình viên
          </h2>
          <PitfallAccordion pitfalls={topic.pitfalls} />
        </section>
      )}

      {/* 4. Practice & Quiz */}
      {showSection('practice') && (
        <section className="space-y-5">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Wrench className="w-5 h-5 text-sky-500" />
            Thực hành & Kiểm tra nhanh
          </h2>
          <PracticePanel
            topicId={topic.id}
            bugHunt={topic.bugHunt}
            xcodeLab={topic.xcodeLab}
            isSolved={solvedBugHunt}
            checkedSteps={checkedLabSteps}
            isDark={isDark}
            onSolveBugHunt={onSolveBugHunt}
            onToggleLabStep={onToggleLabStep}
          />
          <QuizPanel
            topicId={topic.id}
            questions={topic.quiz}
            savedScore={quizScore}
            onRecordScore={onRecordQuizScore}
          />
        </section>
      )}

      {/* 5. Official & Community Sources + Personal Notes */}
      {showSection('sources') && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-purple-400" />
            Nguồn học chính thống & Tài liệu uy tín
          </h2>
          <SourcesList sources={topic.sources} />
          <PersonalNotes note={note} onChange={onUpdateNote} />
        </section>
      )}

      {/* Next / Prev Navigation */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        {prevTopic ? (
          <button
            type="button"
            onClick={() => onSelectTopic(prevTopic.id)}
            className="flex-1 text-left p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-sky-500/50 transition-colors cursor-pointer"
          >
            <div className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              Bài trước
            </div>
            <div className="font-semibold text-sm text-slate-900 dark:text-white mt-0.5">
              {prevTopic.title}
            </div>
          </button>
        ) : (
          <div className="flex-1" />
        )}

        {nextTopic && (
          <button
            type="button"
            onClick={() => onSelectTopic(nextTopic.id)}
            className="flex-1 text-right p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 hover:border-sky-500/50 transition-colors cursor-pointer"
          >
            <div className="text-xs text-sky-500 inline-flex items-center gap-1">
              Bài tiếp theo
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
            <div className="font-semibold text-sm text-slate-900 dark:text-white mt-0.5">
              {nextTopic.title}
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
