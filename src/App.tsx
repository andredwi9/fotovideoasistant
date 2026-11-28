import { useCallback, useEffect, useMemo, useState } from 'react';
import { BookOpen, Camera, Home, Target, User } from 'lucide-react';
import type {
  AppPersistedState,
  AspectRatioType,
  BottomTabId,
  CameraObjectGuideId,
  CameraOverlayType,
  GalleryMediaItem,
  GeneratedContentIdea,
  ModuleId,
  PracticeGroup,
  QuizAttemptRecord,
  SavedEvaluation,
  SavedShotList,
  SavedStoryboard,
  ShotItem,
} from './types';
import { ALL_PHOTOGRAPHY_LESSONS, PHOTOGRAPHY_CHAPTERS } from './data/photographyGuide';
import { ALL_VIDEOGRAPHY_LESSONS, VIDEOGRAPHY_CHAPTERS } from './data/videographyGuide';
import { calculateAppProgress } from './utils/calculations';
import {
  clearAllMediaItems,
  clearPersistedState,
  createInitialAppState,
  getAllMediaItems,
  loadPersistedState,
  savePersistedState,
} from './utils/storage';
import { HomeDashboard } from './components/HomeDashboard';
import { LearnHub } from './components/LearnHub';
import { GuideModule } from './components/GuideModule';
import { CameraAssistant } from './components/CameraAssistant';
import { InteractiveSimulator } from './components/InteractiveSimulator';
import { ContentIdeaGenerator } from './components/ContentIdeaGenerator';
import { ShotListGenerator } from './components/ShotListGenerator';
import { StoryboardMaker } from './components/StoryboardMaker';
import { PracticeChallenge } from './components/PracticeChallenge';
import { SelfAssessment } from './components/SelfAssessment';
import { MyGallery } from './components/MyGallery';
import { QuickTips } from './components/QuickTips';
import { InteractiveQuiz } from './components/InteractiveQuiz';
import { SmartRecommender } from './components/SmartRecommender';
import { ProfileView } from './components/ProfileView';

function mapModuleToBottomTab(moduleId: ModuleId): BottomTabId {
  if (moduleId === 'home' || moduleId === 'smart-recommend') return 'home';
  if (
    moduleId === 'learn-hub' ||
    moduleId === 'photography-guide' ||
    moduleId === 'videography-guide' ||
    moduleId === 'simulator' ||
    moduleId === 'quick-tips' ||
    moduleId === 'quiz'
  ) {
    return 'belajar';
  }
  if (moduleId === 'camera-assistant') return 'camera';
  if (
    moduleId === 'practice' ||
    moduleId === 'content-idea' ||
    moduleId === 'shot-list' ||
    moduleId === 'storyboard' ||
    moduleId === 'self-assessment'
  ) {
    return 'praktik';
  }
  return 'profil';
}

export default function App() {
  const [appState, setAppState] = useState<AppPersistedState>(() => loadPersistedState());
  const [activeModule, setActiveModule] = useState<ModuleId>('home');
  const [mediaItems, setMediaItems] = useState<GalleryMediaItem[]>([]);

  // Cross-module bridges
  const [smartMode, setSmartMode] = useState<'photo' | 'video'>('photo');
  const [focusLessonId, setFocusLessonId] = useState<string | undefined>(undefined);
  const [cameraPreset, setCameraPreset] = useState<{
    guideId?: CameraObjectGuideId;
    overlay?: CameraOverlayType;
    aspectRatio?: AspectRatioType;
    linkedTaskId?: string;
  }>();
  const [shotListDraft, setShotListDraft] = useState<{
    title: string;
    theme: string;
    shots: ShotItem[];
  } | null>(null);
  const [storyboardImport, setStoryboardImport] = useState<{
    title: string;
    shots: ShotItem[];
  } | null>(null);

  // Sync theme to document.documentElement (.dark class for Tailwind v4 @custom-variant dark)
  useEffect(() => {
    const root = document.documentElement;
    if (appState.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [appState.theme]);

  // Persist lightweight state to localStorage
  useEffect(() => {
    savePersistedState(appState);
  }, [appState]);

  const refreshMedia = useCallback(async () => {
    const list = await getAllMediaItems();
    setMediaItems(list);
  }, []);

  useEffect(() => {
    void refreshMedia();
  }, [refreshMedia]);

  const navigateTo = useCallback((nextModule: ModuleId) => {
    setActiveModule(nextModule);
    if (nextModule !== 'home') {
      setAppState((prev) => ({ ...prev, lastActiveModule: nextModule }));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const progress = useMemo(
    () =>
      calculateAppProgress(
        appState,
        ALL_PHOTOGRAPHY_LESSONS.length,
        ALL_VIDEOGRAPHY_LESSONS.length
      ),
    [appState]
  );

  const nextRecommendedLesson = useMemo(() => {
    const nextPhoto = ALL_PHOTOGRAPHY_LESSONS.find(
      (l) => !appState.completedLessons.includes(l.id)
    );
    if (nextPhoto) {
      return { lesson: nextPhoto, targetModule: 'photography-guide' as const };
    }
    const nextVideo = ALL_VIDEOGRAPHY_LESSONS.find(
      (l) => !appState.completedLessons.includes(l.id)
    );
    if (nextVideo) {
      return { lesson: nextVideo, targetModule: 'videography-guide' as const };
    }
    return {
      lesson: ALL_PHOTOGRAPHY_LESSONS[0],
      targetModule: 'photography-guide' as const,
    };
  }, [appState.completedLessons]);

  const handleToggleLessonComplete = (lessonId: string) => {
    setAppState((prev) => {
      const exists = prev.completedLessons.includes(lessonId);
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lessonId)
          : [...prev.completedLessons, lessonId],
      };
    });
  };

  const handleMediaSaved = (item: GalleryMediaItem) => {
    setMediaItems((prev) => [item, ...prev.filter((m) => m.id !== item.id)]);
    if (item.sourceTaskId) {
      setAppState((prev) => ({
        ...prev,
        practicePhotoStatus: {
          ...prev.practicePhotoStatus,
          [item.sourceTaskId!]: {
            completed: true,
            mediaId: item.id,
            previewName: item.title,
          },
        },
      }));
    }
  };

  const handleSaveIdea = (idea: GeneratedContentIdea) => {
    setAppState((prev) => ({
      ...prev,
      savedIdeas: [idea, ...prev.savedIdeas.filter((i) => i.id !== idea.id)],
    }));
  };

  const handleSaveShotList = (list: SavedShotList) => {
    setAppState((prev) => ({
      ...prev,
      savedShotLists: [list, ...prev.savedShotLists.filter((s) => s.id !== list.id)],
    }));
  };

  const handleSaveStoryboard = (sb: SavedStoryboard) => {
    setAppState((prev) => ({
      ...prev,
      savedStoryboards: [sb, ...prev.savedStoryboards.filter((s) => s.id !== sb.id)],
    }));
  };

  const handleSaveEvaluation = (ev: SavedEvaluation) => {
    setAppState((prev) => ({
      ...prev,
      savedEvaluations: [ev, ...prev.savedEvaluations.filter((e) => e.id !== ev.id)],
    }));
  };

  const handleSaveQuizAttempt = (record: QuizAttemptRecord) => {
    setAppState((prev) => ({
      ...prev,
      quizHistory: [record, ...prev.quizHistory].slice(0, 20),
    }));
  };

  const handleDeleteProject = (
    kind: 'idea' | 'shotlist' | 'storyboard' | 'evaluation',
    id: string
  ) => {
    setAppState((prev) => {
      if (kind === 'idea') return { ...prev, savedIdeas: prev.savedIdeas.filter((i) => i.id !== id) };
      if (kind === 'shotlist')
        return { ...prev, savedShotLists: prev.savedShotLists.filter((s) => s.id !== id) };
      if (kind === 'storyboard')
        return { ...prev, savedStoryboards: prev.savedStoryboards.filter((s) => s.id !== id) };
      return { ...prev, savedEvaluations: prev.savedEvaluations.filter((e) => e.id !== id) };
    });
  };

  const handleResetAllData = async () => {
    clearPersistedState();
    await clearAllMediaItems();
    const fresh = createInitialAppState();
    setAppState(fresh);
    setMediaItems([]);
    setActiveModule('home');
  };

  const activeBottomTab = mapModuleToBottomTab(activeModule);
  const totalGalleryItems =
    mediaItems.length +
    appState.savedIdeas.length +
    appState.savedShotLists.length +
    appState.savedStoryboards.length +
    appState.savedEvaluations.length;

  const navItems: { id: BottomTabId; label: string; target: ModuleId; icon: typeof Home }[] = [
    { id: 'home', label: 'Home', target: 'home', icon: Home },
    { id: 'belajar', label: 'Belajar', target: 'learn-hub', icon: BookOpen },
    { id: 'camera', label: 'Camera', target: 'camera-assistant', icon: Camera },
    { id: 'praktik', label: 'Praktik', target: 'practice', icon: Target },
    { id: 'profil', label: 'Profil', target: 'profile', icon: User },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F1F5F9] dark:bg-[#09131D] text-[#082B40] dark:text-slate-100 transition-colors">
      {/* Top Navigation Bar — 3-Zone Contract on Desktop, Compact 48px on Mobile */}
      <header className="sticky top-0 z-30 h-12 md:h-16 bg-white/95 dark:bg-[#0C1926]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 no-print">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-base md:text-lg font-display font-bold tracking-tight text-[#005AA9] dark:text-[#00B4D8] whitespace-nowrap shrink-0 cursor-pointer"
          >
            FotoVideo Assistant
          </button>

          {/* Zone 2: 5 concise single-line text nav links (Desktop) */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeBottomTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.target)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'border-[#005AA9] dark:border-[#00B4D8] text-[#005AA9] dark:text-[#00B4D8] font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-[#082B40] dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() =>
                navigateTo(activeModule === 'camera-assistant' ? 'gallery' : 'camera-assistant')
              }
              className="min-h-[36px] md:min-h-[40px] px-3.5 md:px-4 py-1.5 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {activeModule === 'camera-assistant' ? 'Buka Galeri' : 'Buka Kamera'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-5 md:pt-7 pb-20 md:pb-10">
        {activeModule === 'home' && (
          <HomeDashboard
            userName={appState.userName}
            progress={progress}
            lastActiveModule={appState.lastActiveModule}
            nextLesson={nextRecommendedLesson}
            onNavigate={navigateTo}
            onOpenSmartRecommender={(mode) => {
              setSmartMode(mode);
              navigateTo('smart-recommend');
            }}
            onOpenLesson={(mod, lessonId) => {
              setFocusLessonId(lessonId);
              navigateTo(mod);
            }}
          />
        )}

        {activeModule === 'learn-hub' && (
          <LearnHub progress={progress} onNavigate={navigateTo} />
        )}

        {activeModule === 'smart-recommend' && (
          <SmartRecommender
            initialMode={smartMode}
            onBack={() => navigateTo('home')}
            onLaunchCamera={(preset) => {
              setCameraPreset(preset);
              navigateTo('camera-assistant');
            }}
            onSendToShotList={(title, theme, shots) => {
              setShotListDraft({ title, theme, shots });
              navigateTo('shot-list');
            }}
            onSendToStoryboard={(title, shots) => {
              setStoryboardImport({ title, shots });
              navigateTo('storyboard');
            }}
          />
        )}

        {activeModule === 'photography-guide' && (
          <GuideModule
            title="Photography Guide"
            subtitle="7 bab interaktif fotografi smartphone dari dasar hingga penerapan UMKM & dokumentasi"
            chapters={PHOTOGRAPHY_CHAPTERS}
            completedLessons={appState.completedLessons}
            initialLessonId={focusLessonId}
            onToggleLessonComplete={handleToggleLessonComplete}
            onBack={() => navigateTo('home')}
            onNavigate={navigateTo}
          />
        )}

        {activeModule === 'videography-guide' && (
          <GuideModule
            title="Videography Guide"
            subtitle="9 bab interaktif videografi smartphone: alur produksi, shot size, gerakan, audio & storytelling"
            chapters={VIDEOGRAPHY_CHAPTERS}
            completedLessons={appState.completedLessons}
            initialLessonId={focusLessonId}
            onToggleLessonComplete={handleToggleLessonComplete}
            onBack={() => navigateTo('home')}
            onNavigate={navigateTo}
          />
        )}

        {activeModule === 'camera-assistant' && (
          <CameraAssistant
            initialPreset={cameraPreset}
            onBack={() => navigateTo('home')}
            onMediaSaved={handleMediaSaved}
          />
        )}

        {activeModule === 'simulator' && (
          <InteractiveSimulator onBack={() => navigateTo('home')} />
        )}

        {activeModule === 'content-idea' && (
          <ContentIdeaGenerator
            savedIdeas={appState.savedIdeas}
            onBack={() => navigateTo('home')}
            onSaveIdea={handleSaveIdea}
            onCreateShotList={(title, theme, shots) => {
              setShotListDraft({ title, theme, shots });
              navigateTo('shot-list');
            }}
            onCreateStoryboard={(title, shots) => {
              setStoryboardImport({ title, shots });
              navigateTo('storyboard');
            }}
          />
        )}

        {activeModule === 'shot-list' && (
          <ShotListGenerator
            initialDraft={shotListDraft}
            savedShotLists={appState.savedShotLists}
            onBack={() => navigateTo('home')}
            onSaveShotList={handleSaveShotList}
            onSendToStoryboard={(title, shots) => {
              setStoryboardImport({ title, shots });
              navigateTo('storyboard');
            }}
          />
        )}

        {activeModule === 'storyboard' && (
          <StoryboardMaker
            importedFromShotList={storyboardImport}
            savedStoryboards={appState.savedStoryboards}
            onBack={() => navigateTo('home')}
            onSaveStoryboard={handleSaveStoryboard}
          />
        )}

        {activeModule === 'practice' && (
          <PracticeChallenge
            photoStatus={appState.practicePhotoStatus}
            videoChecklist={appState.practiceVideoChecklist}
            groups={appState.practiceGroups}
            mediaItems={mediaItems}
            onBack={() => navigateTo('home')}
            onUpdatePhotoTask={(taskId, completed, mediaId, previewName) =>
              setAppState((prev) => ({
                ...prev,
                practicePhotoStatus: {
                  ...prev.practicePhotoStatus,
                  [taskId]: { completed, mediaId, previewName },
                },
              }))
            }
            onToggleVideoCheck={(checkId) =>
              setAppState((prev) => ({
                ...prev,
                practiceVideoChecklist: {
                  ...prev.practiceVideoChecklist,
                  [checkId]: !prev.practiceVideoChecklist[checkId],
                },
              }))
            }
            onUpdateGroups={(nextGroups: PracticeGroup[]) =>
              setAppState((prev) => ({ ...prev, practiceGroups: nextGroups }))
            }
            onLaunchCameraForTask={(preset) => {
              setCameraPreset(preset);
              navigateTo('camera-assistant');
            }}
            onMediaSaved={handleMediaSaved}
          />
        )}

        {activeModule === 'self-assessment' && (
          <SelfAssessment
            mediaItems={mediaItems}
            savedEvaluations={appState.savedEvaluations}
            onBack={() => navigateTo('home')}
            onSaveEvaluation={handleSaveEvaluation}
            onNavigate={navigateTo}
          />
        )}

        {activeModule === 'gallery' && (
          <MyGallery
            mediaItems={mediaItems}
            savedIdeas={appState.savedIdeas}
            savedShotLists={appState.savedShotLists}
            savedStoryboards={appState.savedStoryboards}
            savedEvaluations={appState.savedEvaluations}
            onBack={() => navigateTo('home')}
            onRefreshMedia={refreshMedia}
            onDeleteProject={handleDeleteProject}
          />
        )}

        {activeModule === 'quick-tips' && (
          <QuickTips onBack={() => navigateTo('home')} onNavigate={navigateTo} />
        )}

        {activeModule === 'quiz' && (
          <InteractiveQuiz
            quizHistory={appState.quizHistory}
            onBack={() => navigateTo('home')}
            onSaveAttempt={handleSaveQuizAttempt}
          />
        )}

        {activeModule === 'profile' && (
          <ProfileView
            userName={appState.userName}
            theme={appState.theme}
            progress={progress}
            galleryCount={totalGalleryItems}
            onUpdateUserName={(name) => setAppState((prev) => ({ ...prev, userName: name }))}
            onToggleTheme={() =>
              setAppState((prev) => ({
                ...prev,
                theme: prev.theme === 'dark' ? 'light' : 'dark',
              }))
            }
            onNavigate={navigateTo}
            onResetAllData={handleResetAllData}
          />
        )}
      </main>

      {/* Quiet Desktop Footer */}
      <footer className="hidden md:block border-t border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#0C1926]/70 py-5 no-print">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>
            <strong>FotoVideo Assistant</strong> · Learn. Capture. Create. · Studi Kasus Pelatihan PAC Fatayat NU Waru
          </p>
          <p>
            Penyimpanan lokal perangkat (IndexedDB &amp; LocalStorage) · Tanpa login wajib
          </p>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Navigation (5 Tabs, h-14 = 56px; top 48px + bottom 56px = 104px <= 15% cap) */}
      <nav
        aria-label="Navigasi Bawah"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 dark:bg-[#0C1926]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 no-print"
      >
        <div className="grid grid-cols-5 h-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeBottomTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.target)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#005AA9] dark:text-[#00B4D8] font-semibold'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
                <span className="text-[10px] leading-none">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
