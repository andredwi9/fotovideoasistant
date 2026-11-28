import { useState } from 'react';
import { ArrowLeft, Camera, CheckSquare, ClipboardList, LayoutGrid, Video } from 'lucide-react';
import type { AspectRatioType, CameraObjectGuideId, CameraOverlayType, ShotItem } from '../types';
import { SMART_PHOTO_RECOMMENDATIONS, SMART_VIDEO_RECOMMENDATIONS } from '../data/assets';
import { GuideVisualDiagram } from './VisualDiagrams';
import { SafeImage } from './SafeImage';

interface SmartRecommenderProps {
  initialMode: 'photo' | 'video';
  onBack: () => void;
  onLaunchCamera: (preset: {
    guideId: CameraObjectGuideId;
    overlay: CameraOverlayType;
    aspectRatio: AspectRatioType;
  }) => void;
  onSendToShotList: (title: string, theme: string, shots: ShotItem[]) => void;
  onSendToStoryboard: (title: string, shots: ShotItem[]) => void;
}

export function SmartRecommender({
  initialMode,
  onBack,
  onLaunchCamera,
  onSendToShotList,
  onSendToStoryboard,
}: SmartRecommenderProps) {
  const [mode, setMode] = useState<'photo' | 'video'>(initialMode);
  const [selectedPhotoId, setSelectedPhotoId] = useState(SMART_PHOTO_RECOMMENDATIONS[0].id);
  const [selectedVideoId, setSelectedVideoId] = useState(SMART_VIDEO_RECOMMENDATIONS[0].id);
  const [checkedPrep, setCheckedPrep] = useState<Record<string, boolean>>({});

  const activePhoto =
    SMART_PHOTO_RECOMMENDATIONS.find((p) => p.id === selectedPhotoId) ||
    SMART_PHOTO_RECOMMENDATIONS[0];
  const activeVideo =
    SMART_VIDEO_RECOMMENDATIONS.find((v) => v.id === selectedVideoId) ||
    SMART_VIDEO_RECOMMENDATIONS[0];

  const buildVideoShots = (): ShotItem[] =>
    activeVideo.defaultShots.map((s, idx) => ({
      ...s,
      id: `smart-shot-${Date.now()}-${idx + 1}`,
      completed: false,
    }));

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#102030] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Kembali ke Beranda"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#082B40] dark:text-white">
              {mode === 'photo' ? 'Saya Ingin Memotret Apa?' : 'Saya Ingin Membuat Video Apa?'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Rekomendasi cepat terhubung langsung ke Camera Assistant, Shot List &amp; Storyboard
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-800 rounded-xl">
          <button
            type="button"
            onClick={() => setMode('photo')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'photo'
                ? 'bg-white dark:bg-[#005AA9] text-[#082B40] dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Camera className="w-4 h-4" aria-hidden="true" />
            Memotret Apa?
          </button>
          <button
            type="button"
            onClick={() => setMode('video')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'video'
                ? 'bg-white dark:bg-[#005AA9] text-[#082B40] dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Video className="w-4 h-4" aria-hidden="true" />
            Membuat Video Apa?
          </button>
        </div>
      </div>

      {mode === 'photo' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
              Pilih 1 dari 7 Objek Pemotretan
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
              {SMART_PHOTO_RECOMMENDATIONS.map((item) => {
                const isSelected = item.id === activePhoto.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedPhotoId(item.id)}
                    className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#005AA9] border-[#005AA9] text-white'
                        : 'bg-white dark:bg-[#102030] border-slate-200 dark:border-slate-800 text-[#082B40] dark:text-slate-100 hover:border-[#005AA9]'
                    }`}
                  >
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p
                      className={`text-xs mt-0.5 ${
                        isSelected ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch border-b border-slate-100 dark:border-slate-800">
              <div className="md:col-span-5 bg-slate-900 min-h-[200px]">
                {activePhoto.imageUrl ? (
                  <SafeImage
                    src={activePhoto.imageUrl}
                    alt={`Contoh visual ${activePhoto.label}`}
                    className="w-full h-full object-cover"
                    fallbackTitle={activePhoto.label}
                  />
                ) : (
                  <div className="p-4 h-full flex items-center justify-center">
                    <GuideVisualDiagram type={activePhoto.visualType} />
                  </div>
                )}
              </div>
              <div className="md:col-span-7 p-6 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs text-[#005AA9] dark:text-[#00B4D8] font-semibold">
                    Rekomendasi Fotografi · Rasio {activePhoto.aspectRatio}
                  </p>
                  <h2 className="text-xl font-bold text-[#082B40] dark:text-white mt-1">
                    {activePhoto.label}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {activePhoto.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onLaunchCamera({
                      guideId: activePhoto.cameraGuideId,
                      overlay: activePhoto.overlay,
                      aspectRatio: activePhoto.aspectRatio,
                    })
                  }
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer w-full sm:w-auto"
                >
                  <Camera className="w-4 h-4" aria-hidden="true" />
                  Buka di Camera Assistant
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-1">
                  <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Angle Terbaik</p>
                  <p className="text-slate-700 dark:text-slate-200">{activePhoto.angle}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-1">
                  <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Komposisi</p>
                  <p className="text-slate-700 dark:text-slate-200">{activePhoto.composition}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-1">
                  <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Arah Cahaya</p>
                  <p className="text-slate-700 dark:text-slate-200">{activePhoto.lightDirection}</p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-1">
                  <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Framing &amp; Pengaturan</p>
                  <p className="text-slate-700 dark:text-slate-200">
                    {activePhoto.framing}. {activePhoto.cameraSettings}.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-[#EF4444]">Kesalahan Umum untuk Dihindari</h3>
                  <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                    {activePhoto.commonMistakes.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-[#082B40] dark:text-white flex items-center gap-1.5">
                    <CheckSquare className="w-4 h-4 text-[#16A34A]" aria-hidden="true" />
                    Checklist Sebelum Memotret
                  </h3>
                  <div className="space-y-2">
                    {activePhoto.checklist.map((item) => {
                      const key = `${activePhoto.id}-${item}`;
                      return (
                        <label
                          key={key}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={Boolean(checkedPrep[key])}
                            onChange={(e) =>
                              setCheckedPrep((prev) => ({ ...prev, [key]: e.target.checked }))
                            }
                            className="mt-1 w-4 h-4 rounded accent-[#005AA9]"
                          />
                          <span>{item}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-2">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
              Pilih 1 dari 6 Format Video
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2.5">
              {SMART_VIDEO_RECOMMENDATIONS.map((item) => {
                const isSelected = item.id === activeVideo.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedVideoId(item.id)}
                    className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#005AA9] border-[#005AA9] text-white'
                        : 'bg-white dark:bg-[#102030] border-slate-200 dark:border-slate-800 text-[#082B40] dark:text-slate-100 hover:border-[#005AA9]'
                    }`}
                  >
                    <p className="text-sm font-semibold">{item.label}</p>
                    <p
                      className={`text-xs mt-0.5 ${
                        isSelected ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {item.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-8 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
              <div>
                <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">
                  {activeVideo.durationLabel} · {activeVideo.resolution} · Rasio {activeVideo.aspectRatio}
                </p>
                <h2 className="text-xl font-bold text-[#082B40] dark:text-white mt-1">
                  {activeVideo.label}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{activeVideo.concept}</p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onSendToShotList(activeVideo.label, activeVideo.subtitle, buildVideoShots())
                  }
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <ClipboardList className="w-4 h-4" aria-hidden="true" />
                  Buat Shot List
                </button>
                <button
                  type="button"
                  onClick={() => onSendToStoryboard(activeVideo.label, buildVideoShots())}
                  className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-[#082B40] dark:text-white text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4" aria-hidden="true" />
                  Buat Storyboard
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-1">
                <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Hook 3 Detik Awal</p>
                <p className="text-slate-700 dark:text-slate-200">{activeVideo.hook}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-1">
                <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Camera Movement</p>
                <p className="text-slate-700 dark:text-slate-200">{activeVideo.cameraMovement}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-1">
                <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Rekomendasi Audio</p>
                <p className="text-slate-700 dark:text-slate-200">{activeVideo.audio}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-1">
                <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Closing &amp; CTA</p>
                <p className="text-slate-700 dark:text-slate-200">{activeVideo.closing}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#082B40] dark:text-white">
                Rencana Shot List Siap Pakai ({activeVideo.defaultShots.length} Adegan)
              </h3>
              <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-slate-50 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300">
                    <tr>
                      <th className="py-2.5 px-3 font-semibold">Scene</th>
                      <th className="py-2.5 px-3 font-semibold">Subjek &amp; Deskripsi</th>
                      <th className="py-2.5 px-3 font-semibold">Shot / Angle</th>
                      <th className="py-2.5 px-3 font-semibold">Gerakan</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Durasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeVideo.defaultShots.map((shot) => (
                      <tr key={shot.sceneNumber} className="text-slate-700 dark:text-slate-200">
                        <td className="py-2.5 px-3 font-mono tabular-nums font-semibold">
                          #{shot.sceneNumber}
                        </td>
                        <td className="py-2.5 px-3">
                          <p className="font-medium text-[#082B40] dark:text-white">{shot.subject}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">{shot.description}</p>
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">
                          {shot.shotSize} · {shot.cameraAngle}
                        </td>
                        <td className="py-2.5 px-3 whitespace-nowrap">{shot.cameraMovement}</td>
                        <td className="py-2.5 px-3 font-mono tabular-nums text-right whitespace-nowrap">
                          {shot.durationSec} dtk
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
