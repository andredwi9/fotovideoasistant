import { useState } from 'react';
import {
  Aperture,
  ArrowRight,
  BookOpen,
  Camera,
  CheckCircle2,
  Clapperboard,
  ClipboardList,
  Compass,
  Film,
  FolderOpen,
  HelpCircle,
  LayoutGrid,
  Lightbulb,
  PlayCircle,
  RefreshCw,
  Sliders,
  Sparkles,
  Target,
  Video,
} from 'lucide-react';
import type { GuideLesson, ModuleId } from '../types';
import type { AppProgressSummary } from '../utils/calculations';
import { DAILY_TIPS, GENERATED_IMAGES } from '../data/assets';
import { SafeImage } from './SafeImage';

interface HomeDashboardProps {
  userName: string;
  progress: AppProgressSummary;
  lastActiveModule: ModuleId;
  nextLesson: { lesson: GuideLesson; targetModule: 'photography-guide' | 'videography-guide' } | null;
  onNavigate: (moduleId: ModuleId) => void;
  onOpenSmartRecommender: (mode: 'photo' | 'video') => void;
  onOpenLesson: (moduleId: 'photography-guide' | 'videography-guide', lessonId: string) => void;
}

const MENU_ITEMS: {
  id: ModuleId;
  number: string;
  title: string;
  subtitle: string;
  icon: typeof Camera;
}[] = [
  { id: 'photography-guide', number: '01', title: 'Photography Guide', subtitle: 'Dasar, eksposur, cahaya, komposisi & angle', icon: BookOpen },
  { id: 'videography-guide', number: '02', title: 'Videography Guide', subtitle: 'Shot size, gerakan kamera, audio & editing', icon: Film },
  { id: 'camera-assistant', number: '03', title: 'Camera Assistant', subtitle: 'Live preview, grid overlay & panduan objek', icon: Camera },
  { id: 'simulator', number: '04', title: 'Interactive Simulator', subtitle: 'Simulasi eksposur, komposisi, cahaya & gerak', icon: Sliders },
  { id: 'content-idea', number: '05', title: 'Content Idea Generator', subtitle: 'Ide konten 5W+1H, hook, narasi & caption', icon: Lightbulb },
  { id: 'shot-list', number: '06', title: 'Shot List Generator', subtitle: 'Tabel adegan, durasi otomatis & export CSV', icon: ClipboardList },
  { id: 'storyboard', number: '07', title: 'Storyboard Maker', subtitle: 'Kartu visual adegan, template & cetak PDF', icon: LayoutGrid },
  { id: 'practice', number: '08', title: 'Practice Challenge', subtitle: 'Misi 5 foto 10 menit & video 30 detik tim', icon: Target },
  { id: 'self-assessment', number: '09', title: 'Self Assessment', subtitle: 'Rubrik penilaian karya & grafik radar', icon: CheckCircle2 },
  { id: 'gallery', number: '10', title: 'My Gallery', subtitle: 'Foto, video & proyek tersimpan lokal', icon: FolderOpen },
  { id: 'quick-tips', number: '11', title: 'Quick Tips', subtitle: 'Solusi cepat 12 masalah foto & video', icon: HelpCircle },
  { id: 'quiz', number: '12', title: 'Quiz', subtitle: '30 soal interaktif fotografi & videografi', icon: Compass },
];

const MODULE_LABELS: Record<ModuleId, string> = {
  home: 'Beranda',
  'learn-hub': 'Pusat Belajar',
  'photography-guide': 'Photography Guide',
  'videography-guide': 'Videography Guide',
  'camera-assistant': 'Camera Assistant',
  simulator: 'Interactive Simulator',
  'content-idea': 'Content Idea Generator',
  'shot-list': 'Shot List Generator',
  storyboard: 'Storyboard Maker',
  practice: 'Practice Challenge',
  'self-assessment': 'Self Assessment',
  gallery: 'My Gallery',
  'quick-tips': 'Quick Tips',
  quiz: 'Quiz Interaktif',
  'smart-recommend': 'Rekomendasi Cepat',
  profile: 'Profil & Pengaturan',
};

export function HomeDashboard({
  userName,
  progress,
  lastActiveModule,
  nextLesson,
  onNavigate,
  onOpenSmartRecommender,
  onOpenLesson,
}: HomeDashboardProps) {
  const daySeed = new Date().getDate() % DAILY_TIPS.length;
  const [tipIndex, setTipIndex] = useState(daySeed);
  const currentTip = DAILY_TIPS[tipIndex];

  const resumeTarget: ModuleId =
    lastActiveModule && lastActiveModule !== 'home' ? lastActiveModule : 'photography-guide';

  return (
    <div className="space-y-8 pb-6">
      {/* Hero Banner — 2-column balanced layout on desktop */}
      <section className="rounded-2xl bg-[#082B40] text-white overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#005AA9] flex items-center justify-center shrink-0">
                  <Aperture className="w-5 h-5 text-[#00B4D8]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#7DD3FC]">
                    FotoVideo Assistant · Learn. Capture. Create.
                  </p>
                  <p className="text-sm text-slate-300 truncate">
                    Halo, {userName} — Workshop Kreatif Digital · Studi Kasus PAC Fatayat NU Waru
                  </p>
                </div>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-white">
                Kuasai Fotografi &amp; Videografi Smartphone dari Nol hingga Siap Tayang
              </h1>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Pelajari komposisi, pencahayaan alami, panduan kamera langsung, simulator tanpa alat mahal, hingga perencanaan konten dan evaluasi mandiri dalam satu ruang praktik.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('photography-guide')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#00B4D8] hover:bg-[#009FC0] text-[#082B40] font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Mulai Belajar
              </button>
              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Target className="w-4 h-4" aria-hidden="true" />
                Mulai Praktik
              </button>
              <button
                type="button"
                onClick={() => onNavigate(resumeTarget)}
                className="min-h-[44px] px-4 py-2.5 rounded-xl border border-white/25 hover:bg-white/10 text-white font-medium text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 text-[#00B4D8]" aria-hidden="true" />
                Lanjutkan Aktivitas
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full">
            <SafeImage
              src={GENERATED_IMAGES.heroWorkshop}
              alt="Peserta pelatihan fotografi smartphone PAC Fatayat NU Waru mempraktikkan pengambilan gambar"
              className="w-full h-full object-cover"
              fallbackTitle="Workshop Fotografi & Videografi Smartphone"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#082B40]/85 via-[#082B40]/20 to-transparent lg:bg-gradient-to-r lg:from-[#082B40]/60 lg:via-transparent lg:to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-xs text-slate-100">
              Aktivitas terakhir: <span className="font-semibold text-white">{MODULE_LABELS[resumeTarget]}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Progress & Daily Tips Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Progress Pembelajaran & Praktik */}
        <div className="lg:col-span-7 bg-white dark:bg-[#102030] rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold text-[#082B40] dark:text-white">
                Progres Pembelajaran &amp; Praktik
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Terhitung otomatis dari materi dan tugas yang Anda selesaikan
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-200">Materi Selesai</span>
                <span className="font-mono tabular-nums font-semibold text-[#005AA9] dark:text-[#00B4D8]">
                  {progress.learningPercent}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#005AA9] dark:bg-[#00B4D8] transition-all duration-300"
                  style={{ width: `${progress.learningPercent}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {progress.completedLessonsCount} dari {progress.totalLessonsCount} topik panduan selesai
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium text-slate-700 dark:text-slate-200">Tugas Praktik</span>
                <span className="font-mono tabular-nums font-semibold text-[#16A34A]">
                  {progress.practicePercent}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#16A34A] transition-all duration-300"
                  style={{ width: `${progress.practicePercent}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                {progress.photoTasksDone}/5 foto praktik · {progress.videoChecksDone}/6 checklist video
              </p>
            </div>
          </div>

          {nextLesson && (
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Rekomendasi materi selanjutnya · {nextLesson.lesson.chapterTitle}
                </p>
                <p className="text-sm font-semibold text-[#082B40] dark:text-white truncate">
                  {nextLesson.lesson.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenLesson(nextLesson.targetModule, nextLesson.lesson.id)}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-[#005AA9] dark:text-[#00B4D8] text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                Pelajari Sekarang
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {/* Daily Photography Tip */}
        <div className="lg:col-span-5 bg-white dark:bg-[#102030] rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">
                Daily Photography Tips · {currentTip.category}
              </p>
              <button
                type="button"
                onClick={() => setTipIndex((prev) => (prev + 1) % DAILY_TIPS.length)}
                className="min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                aria-label="Ganti tips harian berikutnya"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Tips Lain
              </button>
            </div>
            <h3 className="text-base font-semibold text-[#082B40] dark:text-white">
              {currentTip.title}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {currentTip.body}
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="tabular-nums">
              Tips {tipIndex + 1} dari {DAILY_TIPS.length}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('quick-tips')}
              className="font-semibold text-[#005AA9] dark:text-[#00B4D8] hover:underline cursor-pointer"
            >
              Lihat Troubleshooting Cepat
            </button>
          </div>
        </div>
      </section>

      {/* Smart Recommendation Quick Entry */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => onOpenSmartRecommender('photo')}
          className="text-left bg-white dark:bg-[#102030] hover:border-[#005AA9] dark:hover:border-[#00B4D8] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 transition-colors flex items-center justify-between gap-4 cursor-pointer group"
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#005AA9]/10 dark:bg-[#00B4D8]/15 text-[#005AA9] dark:text-[#00B4D8] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Rekomendasi Cepat Fotografi</p>
              <h2 className="text-base font-semibold text-[#082B40] dark:text-white mt-0.5">
                Saya Ingin Memotret Apa?
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Orang, produk UMKM, makanan, kegiatan, bangunan, pemandangan &amp; kelompok
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#005AA9] dark:group-hover:text-[#00B4D8] shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => onOpenSmartRecommender('video')}
          className="text-left bg-white dark:bg-[#102030] hover:border-[#005AA9] dark:hover:border-[#00B4D8] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 transition-colors flex items-center justify-between gap-4 cursor-pointer group"
        >
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#00B4D8]/15 text-[#005AA9] dark:text-[#00B4D8] flex items-center justify-center shrink-0">
              <Video className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Rekomendasi Cepat Videografi</p>
              <h2 className="text-base font-semibold text-[#082B40] dark:text-white mt-0.5">
                Saya Ingin Membuat Video Apa?
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                Dokumentasi, Reels, promosi produk, tutorial, testimoni &amp; profil organisasi
              </p>
            </div>
          </div>
          <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-[#005AA9] dark:group-hover:text-[#00B4D8] shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      </section>

      {/* 12 Menu Fitur Utama */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl font-semibold text-[#082B40] dark:text-white">
              12 Menu Workshop Interaktif
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Pilih modul panduan, asisten kamera, simulator, perencanaan produksi, atau evaluasi mandiri
            </p>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 inline-flex items-center gap-1.5">
            <Clapperboard className="w-3.5 h-3.5 text-[#005AA9] dark:text-[#00B4D8]" aria-hidden="true" />
            Seluruh modul siap dipakai langsung tanpa login
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="text-left bg-white dark:bg-[#102030] hover:border-[#005AA9] dark:hover:border-[#00B4D8] rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 transition-all hover:shadow-sm flex flex-col justify-between gap-4 cursor-pointer group min-h-[132px]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 group-hover:bg-[#005AA9] group-hover:text-white text-[#005AA9] dark:text-[#00B4D8] flex items-center justify-center transition-colors shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-mono tabular-nums text-slate-400 dark:text-slate-500 font-medium">
                    {item.number}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#082B40] dark:text-white group-hover:text-[#005AA9] dark:group-hover:text-[#00B4D8] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
