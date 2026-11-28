import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Circle,
  Lightbulb,
  Target,
} from 'lucide-react';
import type { GuideChapter, ModuleId } from '../types';
import { GuideVisualDiagram } from './VisualDiagrams';
import { SafeImage } from './SafeImage';

interface GuideModuleProps {
  title: string;
  subtitle: string;
  chapters: GuideChapter[];
  completedLessons: string[];
  initialLessonId?: string;
  onToggleLessonComplete: (lessonId: string) => void;
  onBack: () => void;
  onNavigate: (moduleId: ModuleId) => void;
}

export function GuideModule({
  title,
  subtitle,
  chapters,
  completedLessons,
  initialLessonId,
  onToggleLessonComplete,
  onBack,
  onNavigate,
}: GuideModuleProps) {
  const allLessons = chapters.flatMap((c) => c.lessons);
  const [activeChapterId, setActiveChapterId] = useState(chapters[0]?.id || '');
  const [activeLessonId, setActiveLessonId] = useState(initialLessonId || allLessons[0]?.id || '');

  useEffect(() => {
    if (initialLessonId) {
      const target = allLessons.find((l) => l.id === initialLessonId);
      if (target) {
        setActiveChapterId(target.chapterId);
        setActiveLessonId(target.id);
      }
    }
  }, [initialLessonId]);

  const activeChapter = chapters.find((c) => c.id === activeChapterId) || chapters[0];
  const activeLesson =
    allLessons.find((l) => l.id === activeLessonId) || activeChapter?.lessons[0];

  const completedInModule = allLessons.filter((l) => completedLessons.includes(l.id)).length;
  const modulePercent = Math.round((completedInModule / Math.max(1, allLessons.length)) * 100);
  const isCompleted = activeLesson ? completedLessons.includes(activeLesson.id) : false;

  const currentIndex = allLessons.findIndex((l) => l.id === activeLesson?.id);
  const nextLesson = currentIndex >= 0 && currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  const selectChapter = (chapter: GuideChapter) => {
    setActiveChapterId(chapter.id);
    if (chapter.lessons[0]) {
      setActiveLessonId(chapter.lessons[0].id);
    }
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#102030] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer shrink-0"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#082B40] dark:text-white">{title}</h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#102030] px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 min-w-[200px]">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-slate-600 dark:text-slate-300 font-medium">Progres Modul</span>
            <span className="font-mono tabular-nums font-semibold text-[#005AA9] dark:text-[#00B4D8]">
              {completedInModule}/{allLessons.length} · {modulePercent}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-[#005AA9] dark:bg-[#00B4D8] rounded-full transition-all duration-300"
              style={{ width: `${modulePercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Chapter selector bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {chapters.map((chapter) => {
          const active = chapter.id === activeChapter?.id;
          const chapterDone = chapter.lessons.every((l) => completedLessons.includes(l.id));
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => selectChapter(chapter)}
              className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer inline-flex items-center gap-2 ${
                active
                  ? 'bg-[#005AA9] text-white'
                  : 'bg-white dark:bg-[#102030] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#005AA9]'
              }`}
            >
              <span>
                {chapter.code}. {chapter.title}
              </span>
              {chapterDone && (
                <CheckCircle2
                  className={`w-3.5 h-3.5 ${active ? 'text-[#7DD3FC]' : 'text-[#16A34A]'}`}
                  aria-label="Bab selesai"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Main 2-column Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Lesson List in Current Chapter */}
        <aside className="lg:col-span-4 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
          <div>
            <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">
              Bab {activeChapter.code}
            </p>
            <h2 className="text-base font-bold text-[#082B40] dark:text-white">
              {activeChapter.title}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {activeChapter.subtitle}
            </p>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            {activeChapter.lessons.map((lesson) => {
              const selected = lesson.id === activeLesson?.id;
              const done = completedLessons.includes(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => setActiveLessonId(lesson.id)}
                  className={`w-full text-left p-3 rounded-xl border transition-colors flex items-start gap-2.5 cursor-pointer ${
                    selected
                      ? 'bg-[#005AA9]/10 dark:bg-[#00B4D8]/15 border-[#005AA9] dark:border-[#00B4D8]'
                      : 'bg-slate-50/70 dark:bg-slate-900/50 border-transparent hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <Circle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#082B40] dark:text-white leading-snug">
                      {lesson.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {done ? 'Selesai dipelajari' : 'Belum ditandai selesai'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onNavigate('simulator')}
              className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-[#082B40] dark:text-slate-100 cursor-pointer"
            >
              Coba Simulator
            </button>
            <button
              type="button"
              onClick={() => onNavigate('camera-assistant')}
              className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8] cursor-pointer"
            >
              Buka Kamera
            </button>
          </div>
        </aside>

        {/* Right: Active Lesson Content */}
        {activeLesson && (
          <article className="lg:col-span-8 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            {/* Visual Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-12 bg-[#082B40] text-white">
              <div className="md:col-span-6 p-4 flex items-center justify-center bg-[#061F30]">
                {activeLesson.imageUrl ? (
                  <SafeImage
                    src={activeLesson.imageUrl}
                    alt={`Contoh visual ${activeLesson.title}`}
                    className="w-full h-52 object-cover rounded-xl"
                    fallbackTitle={activeLesson.title}
                  />
                ) : (
                  <div className="w-full h-52">
                    <GuideVisualDiagram type={activeLesson.visualType} />
                  </div>
                )}
              </div>
              <div className="md:col-span-6 p-6 flex flex-col justify-center gap-3">
                <p className="text-xs font-medium text-[#7DD3FC]">
                  {activeLesson.chapterTitle} · {isCompleted ? 'Selesai' : 'Sedang Dipelajari'}
                </p>
                <h2 className="text-xl font-bold leading-snug text-white">
                  {activeLesson.title}
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed">{activeLesson.summary}</p>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {activeLesson.note && (
                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-sm text-amber-950 dark:text-amber-200">
                  <p className="font-semibold mb-1">Catatan Keterbatasan Perangkat Smartphone</p>
                  <p className="leading-relaxed">{activeLesson.note}</p>
                </div>
              )}

              {/* Langkah Penerapan */}
              <div className="space-y-2.5">
                <h3 className="text-base font-semibold text-[#082B40] dark:text-white">
                  Langkah Penerapan
                </h3>
                <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-200 list-decimal pl-5">
                  {activeLesson.steps.map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              {/* Kesalahan Umum & Tips Praktis */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-red-50/70 dark:bg-red-950/30 border border-red-200/70 dark:border-red-900/50 space-y-2">
                  <h4 className="text-sm font-semibold text-[#B91C1C] dark:text-red-300 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Contoh Kesalahan Umum
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-disc pl-5">
                    {activeLesson.mistakes.map((m, i) => (
                      <li key={i}>{m}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-900/50 space-y-2">
                  <h4 className="text-sm font-semibold text-[#005AA9] dark:text-[#7DD3FC] flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Tips Praktis
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-disc pl-5">
                    {activeLesson.tips.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Mini Challenge */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
                <h4 className="text-sm font-semibold text-[#082B40] dark:text-white flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#005AA9] dark:text-[#00B4D8]" aria-hidden="true" />
                  Mini Challenge
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {activeLesson.miniChallenge}
                </p>
              </div>

              {/* Action Bar */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onToggleLessonComplete(activeLesson.id)}
                  className={`min-h-[44px] px-5 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
                    isCompleted
                      ? 'bg-[#16A34A] hover:bg-[#15803D] text-white'
                      : 'bg-[#005AA9] hover:bg-[#004A8F] text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  {isCompleted ? 'Sudah Selesai (Klik untuk Batal)' : 'Tandai Selesai'}
                </button>

                {nextLesson && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveChapterId(nextLesson.chapterId);
                      setActiveLessonId(nextLesson.id);
                    }}
                    className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    Materi Berikutnya
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}
