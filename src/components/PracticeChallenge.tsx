import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Camera,
  CheckCircle2,
  Clock,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  Users,
  Video,
} from 'lucide-react';
import type {
  AspectRatioType,
  CameraObjectGuideId,
  CameraOverlayType,
  GalleryMediaItem,
  PracticeGroup,
} from '../types';
import {
  PRACTICE_PHOTO_TASKS,
  VIDEO_CHALLENGE_STRUCTURE,
  VIDEO_CHALLENGE_TIMELINE,
  VIDEO_SUBMISSION_CHECKLIST,
} from '../data/quickTipsAndTemplates';
import { GuideVisualDiagram } from './VisualDiagrams';
import { saveMediaItem } from '../utils/storage';

interface PracticeChallengeProps {
  photoStatus: Record<string, { completed: boolean; mediaId?: string; previewName?: string }>;
  videoChecklist: Record<string, boolean>;
  groups: PracticeGroup[];
  mediaItems: GalleryMediaItem[];
  onBack: () => void;
  onUpdatePhotoTask: (taskId: string, completed: boolean, mediaId?: string, previewName?: string) => void;
  onToggleVideoCheck: (checkId: string) => void;
  onUpdateGroups: (groups: PracticeGroup[]) => void;
  onLaunchCameraForTask: (preset: {
    guideId: CameraObjectGuideId;
    overlay: CameraOverlayType;
    aspectRatio: AspectRatioType;
    linkedTaskId: string;
  }) => void;
  onMediaSaved: (item: GalleryMediaItem) => void;
}

const TEN_MINUTES_SEC = 600;

export function PracticeChallenge({
  photoStatus,
  videoChecklist,
  groups,
  mediaItems,
  onBack,
  onUpdatePhotoTask,
  onToggleVideoCheck,
  onUpdateGroups,
  onLaunchCameraForTask,
  onMediaSaved,
}: PracticeChallengeProps) {
  const [activeTab, setActiveTab] = useState<'photo' | 'video'>('photo');

  // 10-minute countdown timer
  const [secondsLeft, setSecondsLeft] = useState(TEN_MINUTES_SEC);
  const [timerStatus, setTimerStatus] = useState<'idle' | 'running' | 'paused' | 'finished'>('idle');
  const [selectedGroupId, setSelectedGroupId] = useState(groups[0]?.id || '');

  // Object URLs for previewing linked photos from IndexedDB
  const [previewUrls, setPreviewUrls] = useState<Record<string, string>>({});

  useEffect(() => {
    const urls: Record<string, string> = {};
    for (const task of PRACTICE_PHOTO_TASKS) {
      const st = photoStatus[task.id];
      if (st?.mediaId) {
        const found = mediaItems.find((m) => m.id === st.mediaId);
        if (found) {
          urls[task.id] = URL.createObjectURL(found.blob);
        }
      }
    }
    setPreviewUrls(urls);
    return () => {
      Object.values(urls).forEach((u) => URL.revokeObjectURL(u));
    };
  }, [photoStatus, mediaItems]);

  useEffect(() => {
    if (timerStatus !== 'running') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerStatus('finished');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerStatus]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const photoDoneCount = PRACTICE_PHOTO_TASKS.filter((t) => photoStatus[t.id]?.completed).length;
  const photoProgressPct = Math.round((photoDoneCount / PRACTICE_PHOTO_TASKS.length) * 100);

  const videoDoneCount = VIDEO_SUBMISSION_CHECKLIST.filter((c) => videoChecklist[c.id]).length;
  const videoProgressPct = Math.round((videoDoneCount / VIDEO_SUBMISSION_CHECKLIST.length) * 100);

  const activeGroup = groups.find((g) => g.id === selectedGroupId) || groups[0];

  const handleUploadTaskPhoto = async (taskId: string, taskTitle: string, file: File | undefined) => {
    if (!file) return;
    const mediaItem: GalleryMediaItem = {
      id: `practice-${taskId}-${Date.now()}`,
      type: 'photo',
      title: `Tugas Praktik: ${taskTitle}`,
      caption: 'Hasil Challenge 1 — 1 Lokasi, 5 Foto, 10 Menit',
      technique: taskTitle,
      createdAt: new Date().toISOString(),
      mimeType: file.type || 'image/jpeg',
      blob: file,
      sourceTaskId: taskId,
    };
    await saveMediaItem(mediaItem);
    onMediaSaved(mediaItem);
    onUpdatePhotoTask(taskId, true, mediaItem.id, file.name);
  };

  const handleUpdateGroupName = (groupId: string, newName: string) => {
    onUpdateGroups(groups.map((g) => (g.id === groupId ? { ...g, groupName: newName } : g)));
  };

  const handleUpdateMemberName = (groupId: string, memberIndex: number, newName: string) => {
    onUpdateGroups(
      groups.map((g) => {
        if (g.id !== groupId) return g;
        const nextMembers = g.members.map((m, i) => (i === memberIndex ? { ...m, name: newName } : m));
        return { ...g, members: nextMembers };
      })
    );
  };

  const handleAddGroup = () => {
    const num = groups.length + 1;
    const newGroup: PracticeGroup = {
      id: `group-${Date.now()}`,
      groupName: `Kelompok ${num} — Pelatihan`,
      members: [
        { role: 'Content Director', name: `Peserta ${num}.1` },
        { role: 'Photographer', name: `Peserta ${num}.2` },
        { role: 'Videographer', name: `Peserta ${num}.3` },
        { role: 'Talent', name: `Peserta ${num}.4` },
        { role: 'Editor', name: `Peserta ${num}.5` },
      ],
    };
    onUpdateGroups([...groups, newGroup]);
    setSelectedGroupId(newGroup.id);
  };

  const handleDeleteGroup = (groupId: string) => {
    if (groups.length <= 1) return;
    const next = groups.filter((g) => g.id !== groupId);
    onUpdateGroups(next);
    if (selectedGroupId === groupId && next[0]) {
      setSelectedGroupId(next[0].id);
    }
  };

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
              Practice Challenge
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Tugas praktik terstruktur pelatihan fotografi &amp; videografi PAC Fatayat NU Waru
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-200/80 dark:bg-slate-800 rounded-xl">
          <button
            type="button"
            onClick={() => setActiveTab('photo')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'photo'
                ? 'bg-white dark:bg-[#005AA9] text-[#082B40] dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Camera className="w-4 h-4" aria-hidden="true" />
            Challenge 1: Fotografi
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('video')}
            className={`min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === 'video'
                ? 'bg-white dark:bg-[#005AA9] text-[#082B40] dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <Video className="w-4 h-4" aria-hidden="true" />
            Challenge 2: Videografi
          </button>
        </div>
      </div>

      {/* ================= CHALLENGE 1: PHOTOGRAPHY ================= */}
      {activeTab === 'photo' && (
        <div className="space-y-6">
          {/* Timer & Progress Banner */}
          <section className="bg-[#082B40] text-white rounded-2xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold text-[#7DD3FC]">
                Challenge 1 — Photography Practice
              </p>
              <h2 className="text-2xl font-bold text-white">1 Lokasi, 5 Foto, 10 Menit</h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Latih kepekaan mata tanpa harus berpindah jauh: hasilkan 5 foto dengan teknik berbeda di satu lokasi dalam 10 menit.
              </p>

              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300">Progres Penyelesaian Tugas</span>
                  <span className="font-mono tabular-nums font-bold text-[#00B4D8]">
                    {photoDoneCount}/5 · {photoProgressPct}%
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
                  <div
                    className="h-full bg-[#00B4D8] rounded-full transition-all duration-300"
                    style={{ width: `${photoProgressPct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="lg:col-span-5 bg-white/10 rounded-2xl p-5 flex flex-col items-center gap-3">
              <div className="flex items-center gap-2 text-xs text-[#7DD3FC] font-semibold">
                <Clock className="w-4 h-4" aria-hidden="true" />
                Countdown Timer Praktik
              </div>
              <div
                data-testid="practice-timer"
                className={`text-4xl font-mono tabular-nums font-bold tracking-tight ${
                  secondsLeft <= 60 ? 'text-amber-300' : 'text-white'
                }`}
              >
                {mins}:{secs}
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {timerStatus === 'idle' || timerStatus === 'finished' ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (secondsLeft === 0) setSecondsLeft(TEN_MINUTES_SEC);
                      setTimerStatus('running');
                    }}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-[#00B4D8] hover:bg-[#009FC0] text-[#082B40] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Start
                  </button>
                ) : timerStatus === 'running' ? (
                  <button
                    type="button"
                    onClick={() => setTimerStatus('paused')}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#082B40] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    Pause
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setTimerStatus('running')}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    Resume
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setTimerStatus('idle');
                    setSecondsLeft(TEN_MINUTES_SEC);
                  }}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>
              {timerStatus === 'finished' && (
                <p className="text-xs text-amber-300 font-semibold">
                  Waktu 10 menit selesai! Evaluasi hasil foto Anda di Self Assessment.
                </p>
              )}
            </div>
          </section>

          {/* 5 Photo Tasks List */}
          <div className="space-y-4">
            {PRACTICE_PHOTO_TASKS.map((task) => {
              const st = photoStatus[task.id];
              const isDone = Boolean(st?.completed);
              const previewUrl = previewUrls[task.id];

              return (
                <article
                  key={task.id}
                  className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-4 bg-[#082B40] p-4 flex flex-col justify-center">
                      {previewUrl ? (
                        <div className="space-y-2">
                          <img
                            src={previewUrl}
                            alt={`Hasil praktik ${task.title}`}
                            className="w-full h-48 object-cover rounded-xl"
                          />
                          <p className="text-xs text-emerald-300 font-medium text-center">
                            Foto hasil Anda tersimpan di My Gallery
                          </p>
                        </div>
                      ) : (
                        <div className="h-48">
                          <GuideVisualDiagram type={task.visualType} />
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-8 p-5 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">
                            {isDone ? 'Selesai' : 'Belum Selesai'} · Panduan Overlay {task.recommendedOverlay}
                          </p>
                          <h3 className="text-lg font-bold text-[#082B40] dark:text-white mt-0.5">
                            {task.title}
                          </h3>
                          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                            {task.instructions}
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-1">
                          <p className="font-semibold text-[#005AA9] dark:text-[#00B4D8]">Tips Praktis</p>
                          <p className="text-slate-700 dark:text-slate-200">{task.tips}</p>
                        </div>
                        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 space-y-1">
                          <p className="font-semibold text-[#082B40] dark:text-white">Kriteria Keberhasilan</p>
                          <ul className="list-disc pl-4 text-slate-700 dark:text-slate-200 space-y-0.5">
                            {task.successCriteria.map((c) => (
                              <li key={c}>{c}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() =>
                            onLaunchCameraForTask({
                              guideId: task.recommendedGuide,
                              overlay: task.recommendedOverlay,
                              aspectRatio: '4:3',
                              linkedTaskId: task.id,
                            })
                          }
                          className="min-h-[42px] px-4 py-2 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <Camera className="w-4 h-4" aria-hidden="true" />
                          Buka Kamera
                        </button>

                        <label className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-[#082B40] dark:text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer">
                          <Upload className="w-4 h-4" aria-hidden="true" />
                          Upload Hasil Foto
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) =>
                              void handleUploadTaskPhoto(task.id, task.title, e.target.files?.[0])
                            }
                          />
                        </label>

                        <button
                          type="button"
                          onClick={() =>
                            onUpdatePhotoTask(task.id, !isDone, st?.mediaId, st?.previewName)
                          }
                          className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                            isDone
                              ? 'bg-[#16A34A] text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          {isDone ? 'Tugas Selesai' : 'Tandai Selesai'}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= CHALLENGE 2: VIDEOGRAPHY ================= */}
      {activeTab === 'video' && (
        <div className="space-y-6">
          {/* Brief & Specs */}
          <section className="bg-[#082B40] text-white rounded-2xl p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#7DD3FC]">
                  Challenge 2 — Videography Practice
                </p>
                <h2 className="text-2xl font-bold text-white mt-1">Cerita dalam 30 Detik</h2>
                <p className="text-sm text-slate-300 mt-1">
                  Durasi 30–45 detik · Format Vertikal 9:16 · Rekomendasi 1080p 30 fps · Minimal 5 klip &amp; 3 variasi shot
                </p>
              </div>
              <div className="text-right tabular-nums">
                <p className="text-xs text-slate-300">Checklist Pengumpulan</p>
                <p className="text-2xl font-mono font-bold text-[#00B4D8]">
                  {videoDoneCount}/{VIDEO_SUBMISSION_CHECKLIST.length} ({videoProgressPct}%)
                </p>
              </div>
            </div>

            {/* 4 Tahapan Praktik (40 menit) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {VIDEO_CHALLENGE_TIMELINE.map((t) => (
                <div key={t.phase} className="p-4 rounded-xl bg-white/10 space-y-1">
                  <p className="text-xs font-mono text-[#7DD3FC] font-semibold tabular-nums">
                    {t.minutes} Menit
                  </p>
                  <p className="text-sm font-bold text-white">{t.phase}</p>
                  <p className="text-xs text-slate-300">{t.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 6-Shot Structure & Pre-Submission Checklist */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <h3 className="text-base font-bold text-[#082B40] dark:text-white">
                Struktur 6 Adegan Video 30 Detik (Opening · Main Content · Closing)
              </h3>
              <div className="space-y-2.5">
                {VIDEO_CHALLENGE_STRUCTURE.map((s) => (
                  <div
                    key={s.step}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 flex items-start justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#082B40] dark:text-white">{s.step}</p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{s.desc}</p>
                    </div>
                    <span className="text-xs font-mono tabular-nums font-semibold text-[#005AA9] dark:text-[#00B4D8] whitespace-nowrap">
                      {s.duration}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
              <h3 className="text-base font-bold text-[#082B40] dark:text-white">
                Checklist Sebelum Pengumpulan
              </h3>
              <div className="space-y-3">
                {VIDEO_SUBMISSION_CHECKLIST.map((item) => {
                  const checked = Boolean(videoChecklist[item.id]);
                  return (
                    <label
                      key={item.id}
                      className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => onToggleVideoCheck(item.id)}
                        className="mt-0.5 w-5 h-5 rounded accent-[#16A34A]"
                      />
                      <span
                        className={`text-sm ${
                          checked
                            ? 'line-through text-slate-400 dark:text-slate-500'
                            : 'text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {item.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Group Management (Default 8 groups x 5 roles for PAC Fatayat NU Waru, editable!) */}
          <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#082B40] dark:text-white flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#005AA9] dark:text-[#00B4D8]" aria-hidden="true" />
                  Pengaturan Kelompok Praktik ({groups.length} Kelompok × 5 Peran)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Default kegiatan: 8 kelompok × 5 peserta (PAC Fatayat NU Waru) — dapat diubah, ditambah, atau disesuaikan untuk pelatihan lain
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddGroup}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                Tambah Kelompok
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {groups.map((g, idx) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGroupId(g.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    activeGroup?.id === g.id
                      ? 'bg-[#005AA9] border-[#005AA9] text-white'
                      : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  Kelompok {idx + 1}
                </button>
              ))}
            </div>

            {activeGroup && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div className="flex-1 min-w-[220px] space-y-1">
                    <label htmlFor="group-name-input" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Nama Kelompok
                    </label>
                    <input
                      id="group-name-input"
                      type="text"
                      value={activeGroup.groupName}
                      onChange={(e) => handleUpdateGroupName(activeGroup.id, e.target.value)}
                      className="w-full min-h-[40px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold text-[#082B40] dark:text-white"
                    />
                  </div>
                  {groups.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleDeleteGroup(activeGroup.id)}
                      className="min-h-[40px] px-3 py-2 rounded-xl border border-red-200 dark:border-red-900/50 text-[#EF4444] hover:bg-red-50 dark:hover:bg-red-950/30 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Hapus Kelompok
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {activeGroup.members.map((member, mIdx) => (
                    <div key={member.role} className="space-y-1">
                      <label
                        htmlFor={`member-${activeGroup.id}-${mIdx}`}
                        className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]"
                      >
                        {member.role}
                      </label>
                      <input
                        id={`member-${activeGroup.id}-${mIdx}`}
                        type="text"
                        value={member.name}
                        onChange={(e) =>
                          handleUpdateMemberName(activeGroup.id, mIdx, e.target.value)
                        }
                        className="w-full min-h-[38px] px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-[#082B40] dark:text-white"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
