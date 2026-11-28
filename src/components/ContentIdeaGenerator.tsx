import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  ClipboardList,
  Copy,
  LayoutGrid,
  Lightbulb,
  RefreshCw,
  Save,
} from 'lucide-react';
import type { ContentCategory, ContentIdeaInput, GeneratedContentIdea, ShotItem } from '../types';
import { generateContentIdea, generateDefaultShotList } from '../utils/calculations';

interface ContentIdeaGeneratorProps {
  savedIdeas: GeneratedContentIdea[];
  onBack: () => void;
  onSaveIdea: (idea: GeneratedContentIdea) => void;
  onCreateShotList: (title: string, theme: string, shots: ShotItem[]) => void;
  onCreateStoryboard: (title: string, shots: ShotItem[]) => void;
}

const CATEGORIES: ContentCategory[] = [
  'Kegiatan organisasi',
  'Pengajian',
  'Kegiatan sosial',
  'Seminar',
  'Pelatihan',
  'Promosi UMKM',
  'Kuliner',
  'Edukasi',
  'Personal branding',
  'Dokumentasi',
];

const PLATFORMS = ['Instagram Reels', 'TikTok', 'YouTube Shorts', 'Instagram Feed / Carousel', 'WhatsApp Status', 'YouTube Landscape'];
const DURATIONS = ['15 detik', '30 detik', '45 detik', '60 detik'];
const GOALS = ['Edukasi', 'Dokumentasi', 'Promosi', 'Meningkatkan Interaksi', 'Profil Komunitas'];
const STYLES = ['Hangat & Informatif', 'Ceria & Dinamis', 'Dokumenter Humanis', 'Rapi & Profesional', 'Santai & Akrab'];

export function ContentIdeaGenerator({
  savedIdeas,
  onBack,
  onSaveIdea,
  onCreateShotList,
  onCreateStoryboard,
}: ContentIdeaGeneratorProps) {
  const [input, setInput] = useState<ContentIdeaInput>({
    category: 'Pelatihan',
    theme: 'Pelatihan Dasar Fotografi & Videografi PAC Fatayat NU Waru',
    audience: 'Peserta pelatihan, pengurus organisasi & pelaku UMKM perempuan',
    platform: 'Instagram Reels',
    duration: '30 detik',
    goal: 'Edukasi',
    style: 'Hangat & Informatif',
  });

  const [variant, setVariant] = useState(0);
  const [result, setResult] = useState<GeneratedContentIdea>(() =>
    generateContentIdea(
      {
        category: 'Pelatihan',
        theme: 'Pelatihan Dasar Fotografi & Videografi PAC Fatayat NU Waru',
        audience: 'Peserta pelatihan, pengurus organisasi & pelaku UMKM perempuan',
        platform: 'Instagram Reels',
        duration: '30 detik',
        goal: 'Edukasi',
        style: 'Hangat & Informatif',
      },
      0
    )
  );
  const [validationError, setValidationError] = useState('');
  const [copied, setCopied] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const handleGenerate = (nextVariant: number) => {
    if (!input.theme.trim()) {
      setValidationError('Mohon isi tema konten terlebih dahulu sebelum membuat ide.');
      return;
    }
    setValidationError('');
    setVariant(nextVariant);
    setSavedToast(false);
    setResult(generateContentIdea(input, nextVariant));
  };

  const handleCopy = async () => {
    const text = [
      `JUDUL: ${result.title}`,
      `HOOK: ${result.hook}`,
      `KONSEP VISUAL: ${result.visualConcept}`,
      `NARASI: ${result.narration}`,
      `CAPTION: ${result.caption}`,
      `CTA: ${result.cta}`,
      `HASHTAG: ${result.hashtags.join(' ')}`,
    ].join('\n\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buildLinkedShots = (): ShotItem[] => {
    const durationNum = parseInt(result.input.duration, 10) || 30;
    return generateDefaultShotList({
      title: result.title,
      theme: result.input.theme,
      location: `Lokasi ${result.input.category}`,
      durationSec: durationNum,
      sceneCount: 5,
    });
  };

  return (
    <div className="space-y-6 pb-8">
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
            Content Idea Generator
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            Generator ide berbasis template terstruktur 5W+1H — langsung berfungsi offline tanpa API key
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleGenerate(0);
          }}
          className="lg:col-span-5 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4"
        >
          <h2 className="text-base font-bold text-[#082B40] dark:text-white">
            Pengaturan Perencanaan Konten
          </h2>

          <div className="space-y-1.5">
            <label htmlFor="idea-category" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Jenis Kegiatan / Kategori
            </label>
            <select
              id="idea-category"
              value={input.category}
              onChange={(e) => setInput((p) => ({ ...p, category: e.target.value as ContentCategory }))}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="idea-theme" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Tema Konten
            </label>
            <input
              id="idea-theme"
              type="text"
              value={input.theme}
              onChange={(e) => {
                setInput((p) => ({ ...p, theme: e.target.value }));
                if (validationError) setValidationError('');
              }}
              placeholder="Misal: Bazar UMKM Ramadhan / Kajian Rutin..."
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
            />
            {validationError && (
              <p className="text-xs text-[#EF4444] font-medium" role="alert">
                {validationError}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="idea-audience" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              Target Audiens
            </label>
            <input
              id="idea-audience"
              type="text"
              value={input.audience}
              onChange={(e) => setInput((p) => ({ ...p, audience: e.target.value }))}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="idea-platform" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Platform Publikasi
              </label>
              <select
                id="idea-platform"
                value={input.platform}
                onChange={(e) => setInput((p) => ({ ...p, platform: e.target.value }))}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
              >
                {PLATFORMS.map((pl) => (
                  <option key={pl} value={pl}>
                    {pl}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="idea-duration" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Durasi Video
              </label>
              <select
                id="idea-duration"
                value={input.duration}
                onChange={(e) => setInput((p) => ({ ...p, duration: e.target.value }))}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
              >
                {DURATIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label htmlFor="idea-goal" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Tujuan Konten
              </label>
              <select
                id="idea-goal"
                value={input.goal}
                onChange={(e) => setInput((p) => ({ ...p, goal: e.target.value }))}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
              >
                {GOALS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label htmlFor="idea-style" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
                Gaya Konten
              </label>
              <select
                id="idea-style"
                value={input.style}
                onChange={(e) => setInput((p) => ({ ...p, style: e.target.value }))}
                className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
              >
                {STYLES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lightbulb className="w-4 h-4" aria-hidden="true" />
              Generate
            </button>
            <button
              type="button"
              onClick={() => handleGenerate(variant + 1)}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-[#082B40] dark:text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              Generate Ulang
            </button>
          </div>
        </form>

        {/* Output Panel */}
        <div className="lg:col-span-7 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">
                {result.input.category} · {result.input.platform} · {result.input.duration}
              </p>
              <h2 className="text-lg sm:text-xl font-bold text-[#082B40] dark:text-white mt-1">
                {result.title}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#16A34A]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Tersalin' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={() => {
                  onSaveIdea(result);
                  setSavedToast(true);
                }}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                {savedToast ? 'Tersimpan' : 'Simpan'}
              </button>
            </div>
          </div>

          {/* Hook & Visual Concept */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-900/50 space-y-1">
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#7DD3FC]">Hook Pembuka</p>
              <p className="text-slate-800 dark:text-slate-100 leading-relaxed">{result.hook}</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 space-y-1">
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Konsep Visual</p>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{result.visualConcept}</p>
            </div>
          </div>

          {/* 5W + 1H Planning Matrix */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#082B40] dark:text-white">Perencanaan 5W + 1H</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
              {[
                ['What (Apa)', result.plan5W1H.what],
                ['Who (Siapa)', result.plan5W1H.who],
                ['When (Kapan)', result.plan5W1H.when],
                ['Where (Di mana)', result.plan5W1H.where],
                ['Why (Mengapa)', result.plan5W1H.why],
                ['How (Bagaimana)', result.plan5W1H.how],
              ].map(([label, val]) => (
                <div key={label} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                  <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">{label}</p>
                  <p className="text-slate-700 dark:text-slate-200 mt-0.5">{val}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Ide Foto & Video */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#082B40] dark:text-white">Ide Foto</h3>
              <ul className="space-y-1.5 text-slate-700 dark:text-slate-200 list-disc pl-5">
                {result.photoIdeas.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-bold text-[#082B40] dark:text-white">Ide Video</h3>
              <ul className="space-y-1.5 text-slate-700 dark:text-slate-200 list-disc pl-5">
                {result.videoIdeas.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Rekomendasi Shot */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-[#082B40] dark:text-white">Rekomendasi Shot</h3>
            <ol className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200 list-decimal pl-5">
              {result.shotRecommendations.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>

          {/* Narasi, Caption, CTA, Hashtag */}
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-sm">
            <div>
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Contoh Narasi / Voice Over</p>
              <p className="text-slate-700 dark:text-slate-200 mt-0.5 leading-relaxed">{result.narration}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Contoh Caption</p>
              <p className="text-slate-700 dark:text-slate-200 mt-0.5 whitespace-pre-line leading-relaxed">{result.caption}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Call to Action (CTA)</p>
              <p className="text-slate-800 dark:text-white font-medium mt-0.5">{result.cta}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Hashtag</p>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5 font-mono text-xs">
                {result.hashtags.join('  ')}
              </p>
            </div>
          </div>

          {/* Workflow Bridge Buttons */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onCreateShotList(result.title, result.input.theme, buildLinkedShots())}
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <ClipboardList className="w-4 h-4" aria-hidden="true" />
              Buat Shot List
            </button>
            <button
              type="button"
              onClick={() => onCreateStoryboard(result.title, buildLinkedShots())}
              className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-[#082B40] dark:text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              Buat Storyboard
            </button>
          </div>

          {savedIdeas.length > 0 && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Total ide konten tersimpan di My Gallery: <strong className="tabular-nums">{savedIdeas.length}</strong>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
