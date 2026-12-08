export type PhaseId =
  | 'fundamentals'
  | 'xcode-components'
  | 'interfaces-navigation'
  | 'architecture-reactive'
  | 'patterns-async'
  | 'storage-serialization'
  | 'networking-concurrency'
  | 'dependencies-frameworks'
  | 'accessibility-services'
  | 'quality-testing'
  | 'distribution-cicd'
  | 'continuous-learning';

export type TopicTrack = 'core' | 'uikit' | 'swiftui' | 'architecture' | 'production';
export type TopicLevel = 'beginner' | 'intermediate' | 'advanced';
export type TopicStatus = 'not_started' | 'in_progress' | 'completed';

export type DiagramId =
  | 'arc-retain-cycle'
  | 'vc-lifecycle'
  | 'swiftui-data-flow'
  | 'mvvm-tca-flow'
  | 'async-concurrency-model'
  | 'networking-cache-flow'
  | 'ci-cd-release-flow';

export interface FlutterBridge {
  equivalent: string;
  keyDifferences: string[];
  gotchaFromFlutter: string;
}

export interface TrustedSource {
  title: string;
  url: string;
  provider: string;
  kind: 'official' | 'wwdc' | 'community' | 'repo';
  note: string;
}

export interface CodeExample {
  title: string;
  context: string;
  language: 'swift' | 'bash' | 'yaml' | 'json';
  badCode?: string;
  goodCode: string;
  explanation: string[];
}

export interface RealWorldPitfall {
  title: string;
  symptom: string;
  rootCause: string;
  solution: string;
  discussionNote: string;
}

export interface BugHuntOption {
  id: string;
  label: string;
  isCorrect: boolean;
  explanation: string;
}

export interface BugHuntExercise {
  prompt: string;
  buggyCode: string;
  options: BugHuntOption[];
}

export interface XcodeLab {
  title: string;
  goal: string;
  steps: string[];
  acceptanceCriteria: string[];
  hint: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ConceptSection {
  heading: string;
  narrative: string[];
  codeSnippet?: string;
  codeLanguage?: CodeExample['language'];
  codeCaption?: string;
  callout?: string;
}

export interface RoadmapTopic {
  id: string;
  phaseId: PhaseId;
  title: string;
  englishTitle: string;
  roadmapNodes: string[]; // Exact nodes from ios.pdf covered by this lesson
  track: TopicTrack;
  level: TopicLevel;
  estimatedMinutes: number;
  summary: string;
  concepts?: ConceptSection[];
  keyPoints: string[];
  flutterBridge?: FlutterBridge;
  diagramId?: DiagramId;
  tradeoffs?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  examples: CodeExample[];
  pitfalls: RealWorldPitfall[];
  bugHunt: BugHuntExercise;
  xcodeLab: XcodeLab;
  quiz: QuizQuestion[];
  sources: TrustedSource[];
}

export interface RoadmapPhase {
  id: PhaseId;
  order: number;
  title: string;
  englishTitle: string;
  description: string;
  milestoneSummary: string;
  parallelGroups?: {
    label: string;
    topicIds: string[];
  }[];
  topicIds: string[];
}

export interface CapstoneProject {
  id: string;
  level: TopicLevel;
  title: string;
  subtitle: string;
  estimatedHours: string;
  stack: string[];
  description: string;
  flutterParallel: string;
  features: string[];
  architectureNotes: string[];
  relatedTopicIds: string[];
  deliverables: string[];
}

export interface LearningProgressState {
  statuses: Record<string, TopicStatus>;
  quizScores: Record<string, { score: number; total: number }>;
  solvedBugHunts: Record<string, boolean>;
  checkedLabSteps: Record<string, Record<number, boolean>>;
  notes: Record<string, string>;
  theme: 'dark' | 'light';
  showFlutterBridge: boolean;
}
