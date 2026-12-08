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
    className: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  },
  intermediate: {
    label: 'Trung cấp',
    className: 'bg-[#F05138]/12 text-[#F05138] dark:text-[#FF694F] border-[#F05138]/30',
  },
  advanced: {
    label: 'Nâng cao',
    className: 'bg-purple-500/12 text-purple-600 dark:text-purple-400 border-purple-500/30',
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
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#F05138] dark:hover:text-[#FF694F] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Quay lại sơ đồ Roadmap
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-xl p-1 bg-white dark:bg-[#1d1d1f] border border-[#e5e5ea] dark:border-[#2c2c30]">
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
                        ? 'bg-[#F05138] text-white'
                        : 'bg-[#3a3a3c] text-white'
                    : 'text-[#6e6e73] dark:text-[#a1a1a6] hover:text-[#1d1d1f] dark:hover:text-white'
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
      <div className="rounded-2xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] p-6 space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-[#F05138] dark:text-[#FF694F] bg-[#F05138]/10 px-2.5 py-1 rounded-full border border-[#F05138]/20">
            Giai đoạn {phase.order}: {phase.title}
          </span>
          <span className={`px-2.5 py-1 rounded-full border font-medium ${levelBadge.className}`}>
            {levelBadge.label}
          </span>
          <span className="inline-flex items-center gap-1 text-[#6e6e73] dark:text-[#a1a1a6] px-2 py-1">
            <Clock className="w-3.5 h-3.5" />~{topic.estimatedMinutes} phút
          </span>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1d1d1f] dark:text-[#f5f5f7] tracking-tight">
            {topic.title}
          </h1>
          <p className="text-sm text-[#6e6e73] dark:text-[#8e8e93] font-mono mt-1">
            {topic.englishTitle}
          </p>
        </div>

        <p className="text-[#3a3a3c] dark:text-[#d1d1d6] text-sm sm:text-base leading-relaxed">
          <InlineFormattedText text={topic.summary} />
        </p>

        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-xs text-[#6e6e73] dark:text-[#8e8e93] mr-1 inline-flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" />
            Mục trong ios.pdf:
          </span>
          {topic.roadmapNodes.map((node) => (
            <span
              key={node}
              className="text-xs px-2 py-0.5 rounded-md bg-[#f5f5f7] dark:bg-[#2a2a2e] text-[#424245] dark:text-[#d1d1d6] border border-[#e5e5ea] dark:border-[#3a3a3f]"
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
                ? 'bg-[#F05138] text-white shadow-sm'
                : 'bg-white dark:bg-[#1d1d1f] border border-[#e5e5ea] dark:border-[#2c2c30] text-[#424245] dark:text-[#d1d1d6] hover:border-[#F05138]/50'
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
              <h2 className="text-lg font-bold text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#F05138]" />
                Bài giảng tường thuật từng bước
              </h2>
              <ConceptNarrativeSection concepts={topic.concepts} isDark={isDark} />
            </div>
          )}

          <div className="rounded-2xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] p-5 space-y-3">
            <h2 className="text-lg font-bold text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#F05138]" />
              {topic.concepts && topic.concepts.length > 0
                ? 'Tóm tắt nhanh để ghi nhớ'
                : 'Ý chính cốt lõi cần nắm'}
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-[#3a3a3c] dark:text-[#d1d1d6]">
              {topic.keyPoints.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F05138]/12 text-[#F05138] dark:text-[#FF694F] text-xs font-bold shrink-0 mt-0.5">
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
            <div className="rounded-2xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] p-5 space-y-3">
              <h3 className="font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] text-sm sm:text-base">
                {topic.tradeoffs.caption}
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#e5e5ea] dark:border-[#2c2c30]">
                      {topic.tradeoffs.headers.map((h) => (
                        <th
                          key={h}
                          className="py-2.5 px-3 font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] bg-[#f5f5f7] dark:bg-[#161618]"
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
                        className="border-b last:border-0 border-[#f0f0f3] dark:border-[#2c2c30]"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`py-2.5 px-3 text-[#3a3a3c] dark:text-[#d1d1d6] ${
                              cIdx === 0 ? 'font-semibold text-[#1d1d1f] dark:text-white' : ''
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
          <h2 className="text-lg font-bold text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center gap-2">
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
          <h2 className="text-lg font-bold text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#F05138]" />
            Vấn đề thực tế & Tranh luận của lập trình viên
          </h2>
          <PitfallAccordion pitfalls={topic.pitfalls} />
        </section>
      )}

      {/* 4. Practice & Quiz */}
      {showSection('practice') && (
        <section className="space-y-5">
          <h2 className="text-lg font-bold text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center gap-2">
            <Wrench className="w-5 h-5 text-[#F05138]" />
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
          <h2 className="text-lg font-bold text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#FA7343]" />
            Nguồn học chính thống & Tài liệu uy tín
          </h2>
          <SourcesList sources={topic.sources} />
          <PersonalNotes note={note} onChange={onUpdateNote} />
        </section>
      )}

      {/* Next / Prev Navigation */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-4 border-t border-[#e5e5ea] dark:border-[#2c2c30]">
        {prevTopic ? (
          <button
            type="button"
            onClick={() => onSelectTopic(prevTopic.id)}
            className="flex-1 text-left p-4 rounded-2xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] hover:border-[#F05138]/55 transition-colors cursor-pointer"
          >
            <div className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] inline-flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" />
              Bài trước
            </div>
            <div className="font-semibold text-sm text-[#1d1d1f] dark:text-white mt-0.5">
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
            className="flex-1 text-right p-4 rounded-2xl border border-[#e5e5ea] dark:border-[#2c2c30] bg-white dark:bg-[#1d1d1f] hover:border-[#F05138]/55 transition-colors cursor-pointer"
          >
            <div className="text-xs text-[#F05138] dark:text-[#FF694F] inline-flex items-center gap-1">
              Bài tiếp theo
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
            <div className="font-semibold text-sm text-[#1d1d1f] dark:text-white mt-0.5">
              {nextTopic.title}
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
