import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  CheckCircle2,
  Info,
  Save,
  Upload,
  Video,
} from 'lucide-react';
import type { AssessmentMode, GalleryMediaItem, ModuleId, SavedEvaluation } from '../types';
import {
  calculateRubricResult,
  PHOTO_RUBRIC,
  VIDEO_RUBRIC,
} from '../utils/calculations';
import { RubricRadarChart } from './VisualDiagrams';

interface SelfAssessmentProps {
  mediaItems: GalleryMediaItem[];
  savedEvaluations: SavedEvaluation[];
  onBack: () => void;
  onSaveEvaluation: (evaluation: SavedEvaluation) => void;
  onNavigate: (moduleId: ModuleId) => void;
}

export function SelfAssessment({
  mediaItems,
  savedEvaluations,
  onBack,
  onSaveEvaluation,
  onNavigate,
}: SelfAssessmentProps) {
  const [mode, setMode] = useState<AssessmentMode>('photo');
  const [workTitle, setWorkTitle] = useState('Karya Praktik 1 — Rule of Thirds');
  const [selectedMediaId, setSelectedMediaId] = useState<string>('');
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const [uploadedIsVideo, setUploadedIsVideo] = useState(false);

  const [photoRatings, setPhotoRatings] = useState<Record<string, number>>({
    komposisi: 4,
    pencahayaan: 4,
    ketajaman: 4,
    angle: 3,
    storytelling: 4,
    kelengkapan: 5,
  });

  const [videoRatings, setVideoRatings] = useState<Record<string, number>>({
    komposisi_framing: 4,
    pencahayaan_fokus: 4,
    variasi_shot: 4,
    kreativitas_cerita: 4,
    stabilisasi_audio: 3,
    editing_kelengkapan: 4,
  });

  const [savedNotice, setSavedNotice] = useState('');

  const criteria = mode === 'photo' ? PHOTO_RUBRIC : VIDEO_RUBRIC;
  const activeRatings = mode === 'photo' ? photoRatings : videoRatings;
  const result = calculateRubricResult(mode, activeRatings);

  const filteredGallery = mediaItems.filter((m) => m.type === mode);
  const selectedMedia = filteredGallery.find((m) => m.id === selectedMediaId);

  const [galleryPreviewUrl, setGalleryPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedMedia) {
      setGalleryPreviewUrl(null);
      return;
    }
    const url = URL.createObjectURL(selectedMedia.blob);
    setGalleryPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [selectedMedia]);

  const setRating = (criterionId: string, val: number) => {
    setSavedNotice('');
    if (mode === 'photo') {
      setPhotoRatings((prev) => ({ ...prev, [criterionId]: val }));
    } else {
      setVideoRatings((prev) => ({ ...prev, [criterionId]: val }));
    }
  };

  const handleUploadPreview = (file: File | undefined) => {
    if (!file) return;
    if (uploadedPreviewUrl) URL.revokeObjectURL(uploadedPreviewUrl);
    setSelectedMediaId('');
    setUploadedPreviewUrl(URL.createObjectURL(file));
    setUploadedIsVideo(file.type.startsWith('video/'));
    setWorkTitle(file.name.replace(/\.[^.]+$/, ''));
  };

  const handleSave = () => {
    const record: SavedEvaluation = {
      id: `eval-${Date.now()}`,
      createdAt: new Date().toISOString(),
      mode,
      workTitle: workTitle.trim() || `Evaluasi ${mode === 'photo' ? 'Foto' : 'Video'}`,
      mediaItemId: selectedMediaId || undefined,
      ratings: { ...activeRatings },
      finalScore: result.finalScore,
      category: result.category,
      strengths: result.strengths,
      improvements: result.improvements,
      recommendedPractices: result.recommendedPractices,
    };
    onSaveEvaluation(record);
    setSavedNotice('Hasil evaluasi mandiri berhasil disimpan ke riwayat & My Gallery.');
  };

  const previewUrl = galleryPreviewUrl || uploadedPreviewUrl;
  const previewIsVideo = selectedMedia ? selectedMedia.type === 'video' : uploadedIsVideo;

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
              Self Assessment
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Evaluasi mandiri terukur berbasis rubrik resmi fotografi &amp; videografi
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-800 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setMode('photo');
              setSavedNotice('');
            }}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              mode === 'photo'
                ? 'bg-white dark:bg-[#005AA9] text-[#082B40] dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Camera className="w-4 h-4" aria-hidden="true" />
            Rubrik Fotografi
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('video');
              setSavedNotice('');
            }}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              mode === 'video'
                ? 'bg-white dark:bg-[#005AA9] text-[#082B40] dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Video className="w-4 h-4" aria-hidden="true" />
            Rubrik Videografi
          </button>
        </div>
      </div>

      {/* Transparent notice */}
      <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-900/50 text-xs text-slate-700 dark:text-slate-200 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-[#005AA9] dark:text-[#00B4D8] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Penilaian Mandiri Berbasis Rubrik:</strong> Aplikasi ini menghitung skor secara transparan menggunakan rumus{' '}
          <span className="font-mono">Σ (rating / 5 × bobot aspek)</span> dari penilaian objektif Anda sendiri terhadap karya—bukan skor otomatis buatan tanpa analisis visual nyata.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Work Picker & Rubric Ratings */}
        <div className="lg:col-span-7 space-y-5">
          {/* Work Picker Card */}
          <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h2 className="text-base font-bold text-[#082B40] dark:text-white">
              1. Pilih atau Unggah Karya yang Dinilai
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="eval-title" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Judul Karya
                </label>
                <input
                  id="eval-title"
                  type="text"
                  value={workTitle}
                  onChange={(e) => setWorkTitle(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="eval-gallery" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  Ambil dari My Gallery ({filteredGallery.length})
                </label>
                <select
                  id="eval-gallery"
                  value={selectedMediaId}
                  onChange={(e) => {
                    setSelectedMediaId(e.target.value);
                    const found = filteredGallery.find((m) => m.id === e.target.value);
                    if (found) setWorkTitle(found.title);
                  }}
                  className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
                >
                  <option value="">-- Pilih dari galeri atau unggah --</option>
                  {filteredGallery.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4" aria-hidden="true" />
                Unggah {mode === 'photo' ? 'Foto' : 'Video'} untuk Ditinjau
                <input
                  type="file"
                  accept={mode === 'photo' ? 'image/*' : 'video/*'}
                  className="sr-only"
                  onChange={(e) => handleUploadPreview(e.target.files?.[0])}
                />
              </label>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Opsional — Anda juga bisa langsung menilai karya dari layar HP Anda
              </span>
            </div>

            {previewUrl && (
              <div className="rounded-xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-800">
                {previewIsVideo ? (
                  <video src={previewUrl} controls className="w-full max-h-64" />
                ) : (
                  <img src={previewUrl} alt={workTitle} className="w-full max-h-64 object-contain" />
                )}
              </div>
            )}
          </section>

          {/* Rubric Criteria Card */}
          <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h2 className="text-base font-bold text-[#082B40] dark:text-white">
              2. Beri Rating 1–5 pada Setiap Aspek Rubrik
            </h2>

            <div className="space-y-4">
              {criteria.map((c) => {
                const currentVal = activeRatings[c.id] ?? 3;
                const weighted = ((currentVal / 5) * c.weight).toFixed(1);
                return (
                  <div
                    key={c.id}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-[#082B40] dark:text-white">
                          {c.label} · Bobot {c.weight}%
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {c.description}
                        </p>
                      </div>
                      <span className="text-xs font-mono tabular-nums font-bold text-[#005AA9] dark:text-[#00B4D8] whitespace-nowrap">
                        {weighted}/{c.weight}
                      </span>
                    </div>

                    <div className="flex items-center gap-2" role="radiogroup" aria-label={`Rating ${c.label}`}>
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          type="button"
                          onClick={() => setRating(c.id, rating)}
                          aria-pressed={currentVal === rating}
                          className={`flex-1 min-h-[42px] rounded-xl text-sm font-mono font-bold border transition-colors cursor-pointer ${
                            currentVal === rating
                              ? 'bg-[#005AA9] border-[#005AA9] text-white'
                              : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#005AA9]'
                          }`}
                        >
                          {rating}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right: Score Summary, Radar Chart, Recommendations */}
        <aside className="lg:col-span-5 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-5 lg:sticky lg:top-20">
          <div className="text-center space-y-2 pb-4 border-b border-slate-100 dark:border-slate-800">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Skor Akhir Evaluasi {mode === 'photo' ? 'Fotografi' : 'Videografi'}
            </p>
            <div
              data-testid="assessment-final-score"
              className="text-5xl font-mono tabular-nums font-bold text-[#005AA9] dark:text-[#00B4D8]"
            >
              {result.finalScore}
            </div>
            <p
              className={`text-sm font-bold ${
                result.finalScore >= 80
                  ? 'text-[#16A34A]'
                  : result.finalScore >= 60
                    ? 'text-[#D97706]'
                    : 'text-[#EF4444]'
              }`}
            >
              {result.category} · {result.categoryLabelId}
            </p>

            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mt-2">
              <div
                className="h-full rounded-full bg-[#005AA9] dark:bg-[#00B4D8] transition-all duration-300"
                style={{ width: `${Math.min(100, result.finalScore)}%` }}
              />
            </div>
          </div>

          {/* Radar Chart */}
          <div className="py-1">
            <RubricRadarChart
              items={result.breakdown.map((b) => ({ label: b.label, rating: b.rating }))}
            />
          </div>

          {/* Strengths */}
          <div className="space-y-1.5 text-sm">
            <h3 className="text-xs font-bold text-[#16A34A]">Kekuatan Karya Anda</h3>
            <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200 list-disc pl-4">
              {result.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Areas to Improve */}
          <div className="space-y-1.5 text-sm">
            <h3 className="text-xs font-bold text-[#D97706]">Aspek yang Perlu Ditingkatkan</h3>
            <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200 list-disc pl-4">
              {result.improvements.map((imp) => (
                <li key={imp}>{imp}</li>
              ))}
            </ul>
          </div>

          {/* Recommended Practices */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-[#082B40] dark:text-white">Rekomendasi Latihan</h3>
            <div className="flex flex-wrap gap-2">
              {result.recommendedPractices.map((rec) => (
                <button
                  key={rec.label}
                  type="button"
                  onClick={() => onNavigate(rec.target)}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8] inline-flex items-center gap-1 cursor-pointer"
                >
                  {rec.label}
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            Simpan Evaluasi
          </button>

          {savedNotice && (
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{savedNotice}</span>
            </div>
          )}

          {savedEvaluations.length > 0 && (
            <p className="text-xs text-slate-500 dark:text-slate-400 text-center tabular-nums">
              Total evaluasi tersimpan: <strong>{savedEvaluations.length}</strong>
            </p>
          )}
        </aside>
      </div>
    </div>
  );
}
