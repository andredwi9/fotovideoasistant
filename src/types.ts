export type ModuleId =
  | 'home'
  | 'learn-hub'
  | 'photography-guide'
  | 'videography-guide'
  | 'camera-assistant'
  | 'simulator'
  | 'content-idea'
  | 'shot-list'
  | 'storyboard'
  | 'practice'
  | 'self-assessment'
  | 'gallery'
  | 'quick-tips'
  | 'quiz'
  | 'smart-recommend'
  | 'profile';

export type BottomTabId = 'home' | 'belajar' | 'camera' | 'praktik' | 'profil';

export type ThemeMode = 'light' | 'dark';

export interface GuideLesson {
  id: string;
  chapterId: string;
  chapterTitle: string;
  title: string;
  summary: string;
  note?: string;
  visualType: string;
  imageUrl?: string;
  steps: string[];
  mistakes: string[];
  tips: string[];
  miniChallenge: string;
}

export interface GuideChapter {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  lessons: GuideLesson[];
}

export type CameraOverlayType =
  | 'none'
  | 'rule-of-thirds'
  | 'center'
  | 'symmetry'
  | 'golden-ratio'
  | 'portrait'
  | 'product'
  | 'headroom';

export type AspectRatioType = '1:1' | '4:3' | '16:9' | '9:16';

export type CameraObjectGuideId =
  | 'manusia'
  | 'produk'
  | 'makanan'
  | 'kegiatan'
  | 'kelompok'
  | 'pemandangan';

export interface CameraObjectGuide {
  id: CameraObjectGuideId;
  label: string;
  recommendedOverlay: CameraOverlayType;
  recommendedRatio: AspectRatioType;
  composition: string;
  angle: string;
  lighting: string;
  cameraPosition: string;
  framing: string;
  avoidMistakes: string[];
}

export type ContentCategory =
  | 'Kegiatan organisasi'
  | 'Pengajian'
  | 'Kegiatan sosial'
  | 'Seminar'
  | 'Pelatihan'
  | 'Promosi UMKM'
  | 'Kuliner'
  | 'Edukasi'
  | 'Personal branding'
  | 'Dokumentasi';

export interface ContentIdeaInput {
  category: ContentCategory;
  theme: string;
  audience: string;
  platform: string;
  duration: string;
  goal: string;
  style: string;
}

export interface GeneratedContentIdea {
  id: string;
  createdAt: string;
  input: ContentIdeaInput;
  title: string;
  visualConcept: string;
  hook: string;
  photoIdeas: string[];
  videoIdeas: string[];
  shotRecommendations: string[];
  narration: string;
  caption: string;
  cta: string;
  hashtags: string[];
  plan5W1H: {
    what: string;
    who: string;
    when: string;
    where: string;
    why: string;
    how: string;
  };
}

export interface ShotItem {
  id: string;
  sceneNumber: number;
  shotNumber: number;
  subject: string;
  description: string;
  shotSize: string;
  cameraAngle: string;
  cameraMovement: string;
  audio: string;
  durationSec: number;
  completed: boolean;
}

export interface SavedShotList {
  id: string;
  title: string;
  theme: string;
  location: string;
  platform: string;
  targetDurationSec: number;
  shots: ShotItem[];
  updatedAt: string;
}

export type StoryboardIllustrationId =
  | 'venue-wide'
  | 'speaker-medium'
  | 'hands-detail'
  | 'product-hero'
  | 'food-table'
  | 'interview-ots'
  | 'group-closing'
  | 'mobile-tutorial';

export interface StoryboardFrame {
  id: string;
  sceneNumber: number;
  illustrationId: StoryboardIllustrationId;
  customImageDataUrl?: string;
  visualDescription: string;
  shotSize: string;
  cameraAngle: string;
  cameraMovement: string;
  narration: string;
  audio: string;
  durationSec: number;
}

export interface SavedStoryboard {
  id: string;
  title: string;
  templateName: string;
  frames: StoryboardFrame[];
  updatedAt: string;
}

export interface PracticePhotoTask {
  id: string;
  title: string;
  shortDesc: string;
  visualType: string;
  instructions: string;
  tips: string;
  successCriteria: string[];
  recommendedGuide: CameraObjectGuideId;
  recommendedOverlay: CameraOverlayType;
}

export interface PracticeGroupMember {
  role: 'Content Director' | 'Photographer' | 'Videographer' | 'Talent' | 'Editor';
  name: string;
}

export interface PracticeGroup {
  id: string;
  groupName: string;
  members: PracticeGroupMember[];
}

export type AssessmentMode = 'photo' | 'video';

export interface RubricCriterion {
  id: string;
  label: string;
  weight: number;
  description: string;
  practiceTarget: ModuleId;
  practiceAdvice: string;
}

export interface SavedEvaluation {
  id: string;
  createdAt: string;
  mode: AssessmentMode;
  workTitle: string;
  mediaItemId?: string;
  ratings: Record<string, number>;
  finalScore: number;
  category: string;
  strengths: string[];
  improvements: string[];
  recommendedPractices: { label: string; target: ModuleId }[];
}

export type MediaType = 'photo' | 'video';

export interface GalleryMediaItem {
  id: string;
  type: MediaType;
  title: string;
  caption: string;
  technique: string;
  createdAt: string;
  mimeType: string;
  blob: Blob;
  sourceTaskId?: string;
}

export interface QuickTipItem {
  id: string;
  problem: string;
  category: 'Foto' | 'Video' | 'Konten';
  causes: string[];
  solutions: string[];
  recommendedSettings: string[];
  beforeLabel: string;
  afterLabel: string;
  visualCompareId: string;
  fixSteps: string[];
  relatedModule: 'photography-guide' | 'videography-guide' | 'content-idea';
  relatedLessonTitle: string;
}

export type QuizQuestionType =
  | 'Pilihan Ganda'
  | 'Benar / Salah'
  | 'Identifikasi Teknik'
  | 'Studi Kasus'
  | 'Analisis Gambar';

export interface QuizQuestion {
  id: string;
  category: 'Fotografi' | 'Videografi';
  type: QuizQuestionType;
  question: string;
  visualType?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttemptRecord {
  id: string;
  createdAt: string;
  category: 'Semua' | 'Fotografi' | 'Videografi';
  totalQuestions: number;
  correctCount: number;
  score: number;
}

export interface AppPersistedState {
  userName: string;
  theme: ThemeMode;
  lastActiveModule: ModuleId;
  completedLessons: string[];
  practicePhotoStatus: Record<string, { completed: boolean; mediaId?: string; previewName?: string }>;
  practiceVideoChecklist: Record<string, boolean>;
  practiceGroups: PracticeGroup[];
  savedIdeas: GeneratedContentIdea[];
  savedShotLists: SavedShotList[];
  savedStoryboards: SavedStoryboard[];
  savedEvaluations: SavedEvaluation[];
  quizHistory: QuizAttemptRecord[];
}
