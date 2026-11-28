import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowLeftCircle,
  ArrowRightCircle,
  CheckCircle2,
  Eye,
  Plus,
  Printer,
  Save,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type {
  SavedStoryboard,
  ShotItem,
  StoryboardFrame,
  StoryboardIllustrationId,
} from '../types';
import { STORYBOARD_TEMPLATES } from '../data/quickTipsAndTemplates';
import { convertShotsToStoryboardFrames, calculateTotalDuration } from '../utils/calculations';
import { StoryboardIllustrationSvg } from './VisualDiagrams';

interface StoryboardMakerProps {
  importedFromShotList?: { title: string; shots: ShotItem[] } | null;
  savedStoryboards: SavedStoryboard[];
  onBack: () => void;
  onSaveStoryboard: (sb: SavedStoryboard) => void;
}

const ILLUSTRATION_OPTIONS: { id: StoryboardIllustrationId; label: string }[] = [
  { id: 'venue-wide', label: 'Wide Lokasi' },
  { id: 'speaker-medium', label: 'Aktivitas Medium' },
  { id: 'hands-detail', label: 'Detail Tangan' },
  { id: 'product-hero', label: 'Produk UMKM' },
  { id: 'food-table', label: 'Kuliner 45°' },
  { id: 'interview-ots', label: 'Wawancara / OTS' },
  { id: 'group-closing', label: 'Kelompok Penutup' },
  { id: 'mobile-tutorial', label: 'Tutorial HP' },
];

export function StoryboardMaker({
  importedFromShotList,
  savedStoryboards,
  onBack,
  onSaveStoryboard,
}: StoryboardMakerProps) {
  const defaultTemplate = STORYBOARD_TEMPLATES[0];
  const [title, setTitle] = useState(
    importedFromShotList?.title || defaultTemplate.name
  );
  const [templateName, setTemplateName] = useState(
    importedFromShotList ? 'Impor dari Shot List' : defaultTemplate.name
  );
  const [frames, setFrames] = useState<StoryboardFrame[]>(() =>
    importedFromShotList
      ? convertShotsToStoryboardFrames(importedFromShotList.shots)
      : defaultTemplate.frames.map((f, idx) => ({ ...f, id: `init-sb-${idx + 1}` }))
  );
  const [previewOpen, setPreviewOpen] = useState(false);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (importedFromShotList) {
      setTitle(importedFromShotList.title);
      setTemplateName('Impor dari Shot List');
      setFrames(convertShotsToStoryboardFrames(importedFromShotList.shots));
      setFeedback('Seluruh adegan dari Shot List berhasil diimpor ke Storyboard.');
    }
  }, [importedFromShotList]);

  const totalSec = calculateTotalDuration(frames);

  const renumberFrames = (list: StoryboardFrame[]) =>
    list.map((f, idx) => ({ ...f, sceneNumber: idx + 1 }));

  const handleLoadTemplate = (templateId: string) => {
    const tpl = STORYBOARD_TEMPLATES.find((t) => t.id === templateId);
    if (!tpl) return;
    setTitle(tpl.name);
    setTemplateName(tpl.name);
    setFrames(tpl.frames.map((f, idx) => ({ ...f, id: `tpl-${Date.now()}-${idx}` })));
    setFeedback(`Template "${tpl.name}" diterapkan.`);
  };

  const handleAddFrame = () => {
    const nextNum = frames.length + 1;
    setFrames((prev) => [
      ...prev,
      {
        id: `sb-${Date.now()}`,
        sceneNumber: nextNum,
        illustrationId: 'speaker-medium',
        visualDescription: 'Deskripsi visual adegan baru',
        shotSize: 'Medium Shot',
        cameraAngle: 'Eye Level',
        cameraMovement: 'Static Shot',
        narration: 'Tulis narasi atau teks di layar',
        audio: 'Musik latar / suara narasumber',
        durationSec: 5,
      },
    ]);
  };

  const handleUpdateFrame = (id: string, patch: Partial<StoryboardFrame>) => {
    setFrames((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  };

  const handleDeleteFrame = (id: string) => {
    setFrames((prev) => renumberFrames(prev.filter((f) => f.id !== id)));
  };

  const handleMoveFrame = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= frames.length) return;
    const copy = [...frames];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    setFrames(renumberFrames(copy));
  };

  const handleUploadFrameImage = (id: string, file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleUpdateFrame(id, { customImageDataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    const record: SavedStoryboard = {
      id: `sb-saved-${Date.now()}`,
      title: title.trim() || 'Storyboard Tanpa Judul',
      templateName,
      frames,
      updatedAt: new Date().toISOString(),
    };
    onSaveStoryboard(record);
    setFeedback('Storyboard berhasil disimpan ke My Gallery.');
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 no-print">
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
              Storyboard Maker
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Visualisasikan setiap adegan dengan 7 template siap pakai, ilustrasi SVG atau unggah foto sketsa
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#102030] text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-4 h-4" aria-hidden="true" />
            Preview Storyboard
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            Simpan
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            Print Storyboard
          </button>
        </div>
      </div>

      {/* Controls & Template Picker */}
      <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 no-print">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-6 space-y-1">
            <label htmlFor="sb-title" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Judul Storyboard
            </label>
            <input
              id="sb-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
            />
          </div>
          <div className="md:col-span-6 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 tabular-nums">
              Total Frame: <strong className="font-mono">{frames.length}</strong> · Estimasi Durasi:{' '}
              <strong className="font-mono text-[#005AA9] dark:text-[#00B4D8]">{totalSec} detik</strong>
            </div>
            <button
              type="button"
              onClick={handleAddFrame}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Tambah Frame
            </button>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Pilih Template Storyboard Siap Pakai (7 Template)
          </p>
          <div className="flex flex-wrap gap-2">
            {STORYBOARD_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleLoadTemplate(tpl.id)}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  templateName === tpl.name
                    ? 'bg-[#005AA9] border-[#005AA9] text-white'
                    : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#005AA9]'
                }`}
              >
                {tpl.name}
              </button>
            ))}
          </div>
        </div>

        {feedback && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{feedback}</span>
          </div>
        )}
      </section>

      {/* Printable Title */}
      <div className="hidden print:block mb-4">
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="text-sm">
          {frames.length} Adegan · Total Durasi {totalSec} detik
        </p>
      </div>

      {/* Storyboard Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {frames.map((frame, idx) => (
          <article
            key={frame.id}
            className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col print-break-avoid"
          >
            {/* Card Header */}
            <div className="px-4 py-3 bg-slate-50 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-[#005AA9] dark:text-[#00B4D8] tabular-nums">
                Adegan #{frame.sceneNumber} · {frame.durationSec} dtk
              </span>
              <div className="flex items-center gap-1 no-print">
                <button
                  type="button"
                  onClick={() => handleMoveFrame(idx, -1)}
                  disabled={idx === 0}
                  className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                  aria-label={`Geser Adegan ${frame.sceneNumber} ke kiri`}
                >
                  <ArrowLeftCircle className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMoveFrame(idx, 1)}
                  disabled={idx === frames.length - 1}
                  className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 disabled:opacity-30 cursor-pointer"
                  aria-label={`Geser Adegan ${frame.sceneNumber} ke kanan`}
                >
                  <ArrowRightCircle className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteFrame(frame.id)}
                  className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-950/50 text-[#EF4444] cursor-pointer"
                  aria-label={`Hapus Adegan ${frame.sceneNumber}`}
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Visual Box */}
            <div className="aspect-video bg-[#082B40] relative overflow-hidden">
              {frame.customImageDataUrl ? (
                <img
                  src={frame.customImageDataUrl}
                  alt={`Sketsa Adegan ${frame.sceneNumber}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <StoryboardIllustrationSvg id={frame.illustrationId} />
              )}
            </div>

            {/* Visual Picker Controls */}
            <div className="px-4 py-2.5 bg-slate-50/70 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2 no-print">
              <select
                value={frame.illustrationId}
                onChange={(e) =>
                  handleUpdateFrame(frame.id, {
                    illustrationId: e.target.value as StoryboardIllustrationId,
                    customImageDataUrl: undefined,
                  })
                }
                aria-label={`Pilih ilustrasi Adegan ${frame.sceneNumber}`}
                className="flex-1 min-h-[34px] px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-[#082B40] dark:text-white"
              >
                {ILLUSTRATION_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    Ilustrasi: {opt.label}
                  </option>
                ))}
              </select>

              <label className="min-h-[34px] px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8] inline-flex items-center gap-1 cursor-pointer whitespace-nowrap">
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                Unggah
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleUploadFrameImage(frame.id, e.target.files?.[0])}
                />
              </label>
            </div>

            {/* Frame Fields */}
            <div className="p-4 space-y-3 text-xs flex-1">
              <div className="space-y-1">
                <label className="font-semibold text-slate-600 dark:text-slate-400">
                  Deskripsi Visual
                </label>
                <textarea
                  rows={2}
                  value={frame.visualDescription}
                  onChange={(e) =>
                    handleUpdateFrame(frame.id, { visualDescription: e.target.value })
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-[#082B40] dark:text-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600 dark:text-slate-400">Shot</label>
                  <input
                    type="text"
                    value={frame.shotSize}
                    onChange={(e) => handleUpdateFrame(frame.id, { shotSize: e.target.value })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600 dark:text-slate-400">Angle</label>
                  <input
                    type="text"
                    value={frame.cameraAngle}
                    onChange={(e) => handleUpdateFrame(frame.id, { cameraAngle: e.target.value })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600 dark:text-slate-400">Gerak</label>
                  <input
                    type="text"
                    value={frame.cameraMovement}
                    onChange={(e) => handleUpdateFrame(frame.id, { cameraMovement: e.target.value })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-slate-600 dark:text-slate-400">Narasi / Teks</label>
                <input
                  type="text"
                  value={frame.narration}
                  onChange={(e) => handleUpdateFrame(frame.id, { narration: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2 space-y-1">
                  <label className="font-semibold text-slate-600 dark:text-slate-400">Audio</label>
                  <input
                    type="text"
                    value={frame.audio}
                    onChange={(e) => handleUpdateFrame(frame.id, { audio: e.target.value })}
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-semibold text-slate-600 dark:text-slate-400">Durasi (dtk)</label>
                  <input
                    type="number"
                    min={1}
                    max={120}
                    value={frame.durationSec}
                    onChange={(e) =>
                      handleUpdateFrame(frame.id, { durationSec: Math.max(1, Number(e.target.value)) })
                    }
                    className="w-full px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {savedStoryboards.length > 0 && (
        <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 no-print space-y-2">
          <h2 className="text-sm font-semibold text-[#082B40] dark:text-white">
            Muat Storyboard Tersimpan ({savedStoryboards.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {savedStoryboards.map((sb) => (
              <button
                key={sb.id}
                type="button"
                onClick={() => {
                  setTitle(sb.title);
                  setTemplateName(sb.templateName);
                  setFrames(sb.frames);
                  setFeedback(`Memuat storyboard "${sb.title}".`);
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium text-[#082B40] dark:text-slate-100 cursor-pointer"
              >
                {sb.title} ({sb.frames.length} frame)
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Preview Modal */}
      {previewOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Preview Storyboard"
        >
          <div className="bg-white dark:bg-[#102030] rounded-2xl max-w-4xl w-full max-h-[88vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
              <div>
                <h2 className="text-lg font-bold text-[#082B40] dark:text-white">{title}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {frames.length} Adegan · Total Durasi {totalSec} detik
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewOpen(false)}
                className="min-h-[40px] min-w-[40px] rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center cursor-pointer"
                aria-label="Tutup preview"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {frames.map((f) => (
                <div key={f.id} className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                  <div className="aspect-video bg-[#082B40]">
                    {f.customImageDataUrl ? (
                      <img src={f.customImageDataUrl} alt={`Adegan ${f.sceneNumber}`} className="w-full h-full object-cover" />
                    ) : (
                      <StoryboardIllustrationSvg id={f.illustrationId} />
                    )}
                  </div>
                  <div className="p-3.5 text-xs space-y-1">
                    <p className="font-mono font-bold text-[#005AA9] dark:text-[#00B4D8]">
                      Adegan #{f.sceneNumber} · {f.shotSize} · {f.cameraAngle} · {f.cameraMovement} · {f.durationSec} dtk
                    </p>
                    <p className="font-semibold text-[#082B40] dark:text-white">{f.visualDescription}</p>
                    <p className="text-slate-600 dark:text-slate-300">Narasi: {f.narration}</p>
                    <p className="text-slate-500 dark:text-slate-400">Audio: {f.audio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
