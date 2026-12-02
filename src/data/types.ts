export type AppTab =
  | 'dashboard'
  | 'curriculum'
  | 'videos'
  | 'labs'
  | 'exam'
  | 'quiz'
  | 'formulas'
  | 'library'
  | 'ai';

export type LabId =
  | 'vehicle3d'
  | 'laplace3d'
  | 'matrix'
  | 'fourier'
  | 'routh'
  | 'zplane3d';

export interface VariableDefinition {
  symbolTex: string;
  name: string;
  initialForm: string;
  meaning: string;
  masterCaseRole: string;
}

export interface ModulePedagogyContext {
  whyLearn: string;
  bridgeFromPrevious: string;
  bridgeToNext: string;
  masterCaseSpotlight: string;
  prerequisiteTopicIds: string[];
  variables: VariableDefinition[];
}

export interface MathPrereqTopic {
  id: string;
  index: string;
  title: string;
  levelBadge: string;
  smaAnchor: string;
  whyNeededHere: string;
  usedInModules: { id: string; label: string }[];
  rules: { label: string; tex: string; explanation: string }[];
  workedMiniExample: {
    prompt: string;
    steps: { note: string; tex: string }[];
  };
  beginnerPitfall: string;
}

export interface FormulaCard {
  label: string;
  tex: string;
  note: string;
}

export interface WorkedStep {
  title: string;
  explanation: string;
  tex?: string;
}

export interface WorkedCaseStudy {
  id: string;
  title: string;
  source: string;
  difficulty: 'Dasar' | 'Klasik UAS' | 'Tantangan';
  problem: string;
  problemTex?: string;
  steps: WorkedStep[];
  finalAnswerTex: string;
  keyTakeaway: string;
}

export interface PracticeGivenItem {
  symbolTex?: string;
  label: string;
  valueTex?: string;
  context: string;
}

export interface PracticeDerivationStep {
  stepTitle: string;
  formulaName?: string;
  formulaTex?: string;
  explanation: string;
  derivationTex: string;
}

export interface ModulePracticeProblem {
  id: string;
  moduleId: string;
  title: string;
  contextTag: string;
  estimatedMinutes: number;
  problem: string;
  problemTex?: string;
  hint: string;
  options: { key: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  diketahui: PracticeGivenItem[];
  ditanya: string[];
  dijawab: PracticeDerivationStep[];
  kesimpulanTex: string;
  verifikasiCepat: string;
}

export interface CurriculumModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  slides: string;
  track: 'core-uas' | 'extended';
  examWeight: string;
  summary: string;
  intuition: string;
  physicalAnalogy: string;
  keyConcepts: { heading: string; bullets: string[] }[];
  formulas: FormulaCard[];
  caseStudies: WorkedCaseStudy[];
  examTraps: string[];
  recommendedLab: LabId;
  recommendedLabLabel: string;
}

export interface EssaySubPart {
  label: string; // 'a', 'b', 'c', 'd'
  prompt: string;
  points: number;
  hint: string;
  modelSolutionSteps: WorkedStep[];
  finalAnswer: string;
  rubricChecks: { id: string; text: string; points: number }[];
  commonMistake: string;
}

export interface EssayQuestion {
  id: string;
  number: 1 | 2 | 3;
  title: string;
  topicTag: string;
  recommendedMinutes: number;
  totalPoints: number;
  stem: string;
  stemTex?: string;
  subParts: EssaySubPart[];
  relatedModuleId: string;
  relatedLab: LabId;
}

export interface ExamPacket {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  difficulty: 'Standar UAS' | 'Variasi Desain' | 'Tantangan Penuh';
  durationMinutes: number;
  totalPoints: number;
  description: string;
  questions: [EssayQuestion, EssayQuestion, EssayQuestion];
}

export interface QuizQuestion {
  id: string;
  source: 'Modul Sistem Linear (50 Soal)' | 'Modul Sinyal & Sistem (40 Soal)';
  track: 'core-uas' | 'extended';
  topic: string;
  question: string;
  options: { key: string; text: string }[];
  answer: string;
  explanation: string;
  relatedModuleId: string;
}

export interface ExamAttemptRecord {
  packetId: string;
  packetTitle: string;
  dateIso: string;
  score: number;
  totalPoints: number;
  elapsedSeconds: number;
  checkedRubricIds: string[];
}

export interface VideoChapter {
  label: string;
  startSec: number;
}

export interface VideoTranscriptSegment {
  chapter: string;
  startSec: number;
  text: string;
}

export interface VideoLesson {
  id: string;
  moduleId: string;
  number: number;
  title: string;
  subtitle: string;
  durationSec: number;
  sizeMB: number;
  videoUrl: string;
  localFallbackUrl: string;
  downloadUrl: string;
  chapters: VideoChapter[];
  transcript: VideoTranscriptSegment[];
}
