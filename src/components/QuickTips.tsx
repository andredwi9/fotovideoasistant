import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, Wrench } from 'lucide-react';
import type { ModuleId } from '../types';
import { QUICK_TIPS_ITEMS } from '../data/quickTipsAndTemplates';
import { BeforeAfterComparisonSvg } from './VisualDiagrams';

interface QuickTipsProps {
  onBack: () => void;
  onNavigate: (moduleId: ModuleId) => void;
}

export function QuickTips({ onBack, onNavigate }: QuickTipsProps) {
  const [selectedId, setSelectedId] = useState(QUICK_TIPS_ITEMS[0].id);
  const [categoryFilter, setCategoryFilter] = useState<'Semua' | 'Foto' | 'Video' | 'Konten'>('Semua');

  const filtered = QUICK_TIPS_ITEMS.filter(
    (item) => categoryFilter === 'Semua' || item.category === categoryFilter
  );
  const activeTip =
    filtered.find((t) => t.id === selectedId) || filtered[0] || QUICK_TIPS_ITEMS[0];

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#102030] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#082B40] dark:text-white">
              Apa masalah foto atau video Anda?
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Diagnosis cepat 12 kendala umum lengkap dengan perbandingan sebelum–sesudah dan langkah perbaikan
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-800 rounded-xl">
          {(['Semua', 'Foto', 'Video', 'Konten'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategoryFilter(cat);
                const first = QUICK_TIPS_ITEMS.find((i) => cat === 'Semua' || i.category === cat);
                if (first) setSelectedId(first.id);
              }}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                categoryFilter === cat
                  ? 'bg-white dark:bg-[#005AA9] text-[#082B40] dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 12 Problem Buttons */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
          {filtered.map((item) => {
            const active = item.id === activeTip.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`text-left min-h-[48px] px-4 py-3 rounded-xl border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                  active
                    ? 'bg-[#005AA9] border-[#005AA9] text-white'
                    : 'bg-white dark:bg-[#102030] border-slate-200 dark:border-slate-800 text-[#082B40] dark:text-slate-100 hover:border-[#005AA9]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <HelpCircle
                    className={`w-4 h-4 shrink-0 ${active ? 'text-[#7DD3FC]' : 'text-[#005AA9] dark:text-[#00B4D8]'}`}
                    aria-hidden="true"
                  />
                  <span className="text-sm font-semibold truncate">{item.problem}</span>
                </div>
                <span className={`text-[11px] shrink-0 ${active ? 'text-sky-100' : 'text-slate-400'}`}>
                  {item.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right: Troubleshooting Detail Card */}
        <article className="lg:col-span-7 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
            <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">
              Quick Tips · Kategori {activeTip.category}
            </p>
            <h2 className="text-xl font-bold text-[#082B40] dark:text-white mt-1">
              {activeTip.problem}
            </h2>
          </div>

          {/* Visual Before / After Comparison */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
              Ilustrasi Sebelum &amp; Sesudah Perbaikan
            </p>
            <BeforeAfterComparisonSvg
              compareId={activeTip.visualCompareId}
              beforeLabel={activeTip.beforeLabel}
              afterLabel={activeTip.afterLabel}
            />
          </div>

          {/* Causes & Solutions */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50 space-y-2">
              <h3 className="text-xs font-bold text-amber-800 dark:text-amber-300">
                Kemungkinan Penyebab
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 list-disc pl-4">
                {activeTip.causes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 space-y-2">
              <h3 className="text-xs font-bold text-[#15803D] dark:text-emerald-300">
                Solusi Utama
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 list-disc pl-4">
                {activeTip.solutions.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recommended Camera Settings */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 space-y-2">
            <h3 className="text-xs font-bold text-[#005AA9] dark:text-[#00B4D8] flex items-center gap-1.5">
              <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
              Pengaturan Kamera yang Disarankan
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-200 font-medium">
              {activeTip.recommendedSettings.join('  ·  ')}
            </p>
          </div>

          {/* Step-by-Step Fix */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#082B40] dark:text-white flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
              Langkah Perbaikan Cepat
            </h3>
            <ol className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-decimal pl-5">
              {activeTip.fixSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          {/* Related Learning Material Link */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Rekomendasi Materi Terkait</p>
              <p className="text-sm font-semibold text-[#082B40] dark:text-white">
                {activeTip.relatedLessonTitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(activeTip.relatedModule)}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              Pelajari Materinya
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
