import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Compass,
  Film,
  HelpCircle,
  LayoutGrid,
  Lightbulb,
  Sliders,
} from 'lucide-react';
import type { ModuleId } from '../types';
import type { AppProgressSummary } from '../utils/calculations';

interface LearnHubProps {
  progress: AppProgressSummary;
  onNavigate: (moduleId: ModuleId) => void;
}

export function LearnHub({ progress, onNavigate }: LearnHubProps) {
  const learnModules: { id: ModuleId; title: string; desc: string; icon: typeof BookOpen }[] = [
    {
      id: 'photography-guide',
      title: '01. Photography Guide',
      desc: '7 bab lengkap: Dasar, Kamera HP, Exposure Triangle, Lighting, Composition, Angle & Penerapan.',
      icon: BookOpen,
    },
    {
      id: 'videography-guide',
      title: '02. Videography Guide',
      desc: '9 bab lengkap: Workflow, Settings, Shot Size, Angle, Movement, Framing, Audio, Editing & Storytelling.',
      icon: Film,
    },
    {
      id: 'simulator',
      title: '04. Interactive Simulator',
      desc: '5 lab interaktif tanpa kamera: Exposure, Composition, Lighting, Shot Size & Camera Movement.',
      icon: Sliders,
    },
    {
      id: 'quick-tips',
      title: '11. Quick Tips Troubleshooting',
      desc: 'Solusi instan untuk 12 masalah foto & video dengan perbandingan sebelum–sesudah.',
      icon: HelpCircle,
    },
    {
      id: 'quiz',
      title: '12. Quiz Interaktif (30 Soal)',
      desc: 'Uji pemahaman 15 soal fotografi & 15 soal videografi lengkap dengan pembahasan.',
      icon: Compass,
    },
  ];

  const productionTools: { id: ModuleId; title: string; desc: string; icon: typeof Lightbulb }[] = [
    {
      id: 'content-idea',
      title: '05. Content Idea Generator',
      desc: 'Susun konsep 5W+1H, hook, narasi, caption & hashtag siap pakai.',
      icon: Lightbulb,
    },
    {
      id: 'shot-list',
      title: '06. Shot List Generator',
      desc: 'Buat tabel daftar shot, hitung durasi otomatis, export CSV & cetak PDF.',
      icon: ClipboardList,
    },
    {
      id: 'storyboard',
      title: '07. Storyboard Maker',
      desc: 'Rancang kartu visual adegan dengan 7 template dan ilustrasi siap pakai.',
      icon: LayoutGrid,
    },
    {
      id: 'self-assessment',
      title: '09. Self Assessment',
      desc: 'Nilai karya foto & video menggunakan rubrik berbobot dan grafik radar.',
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="space-y-8 pb-8">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#082B40] dark:text-white">
            Pusat Belajar &amp; Perencanaan Konten
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
            Pelajari teknik visual, latih di simulator, lalu susun rencana konten sebelum praktik
          </p>
        </div>
        <div className="text-xs font-medium text-slate-600 dark:text-slate-300 tabular-nums">
          Progres Belajar:{' '}
          <strong className="font-mono text-[#005AA9] dark:text-[#00B4D8]">
            {progress.completedLessonsCount}/{progress.totalLessonsCount} ({progress.learningPercent}%)
          </strong>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#082B40] dark:text-white">
          Materi, Simulator &amp; Kuis
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {learnModules.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onNavigate(m.id)}
                className="text-left bg-white dark:bg-[#102030] hover:border-[#005AA9] dark:hover:border-[#00B4D8] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 transition-colors flex flex-col justify-between gap-4 cursor-pointer group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#005AA9]/10 dark:bg-[#00B4D8]/15 text-[#005AA9] dark:text-[#00B4D8] flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-[#082B40] dark:text-white group-hover:text-[#005AA9] dark:group-hover:text-[#00B4D8]">
                    {m.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8] inline-flex items-center gap-1">
                  Buka Modul
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#082B40] dark:text-white">
          Alat Perencanaan &amp; Evaluasi Karya
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {productionTools.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onNavigate(m.id)}
                className="text-left bg-white dark:bg-[#102030] hover:border-[#005AA9] dark:hover:border-[#00B4D8] rounded-2xl p-5 border border-slate-200 dark:border-slate-800 transition-colors flex items-center justify-between gap-4 cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-[#005AA9] dark:text-[#00B4D8] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#082B40] dark:text-white group-hover:text-[#005AA9] dark:group-hover:text-[#00B4D8]">
                      {m.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#005AA9] shrink-0" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
