import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  Download,
  Edit3,
  LayoutGrid,
  Plus,
  Printer,
  Save,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { SavedShotList, ShotItem } from '../types';
import {
  calculateTotalDuration,
  exportShotListToCsv,
  generateDefaultShotList,
} from '../utils/calculations';

interface ShotListGeneratorProps {
  initialDraft?: { title: string; theme: string; shots: ShotItem[] } | null;
  savedShotLists: SavedShotList[];
  onBack: () => void;
  onSaveShotList: (list: SavedShotList) => void;
  onSendToStoryboard: (title: string, shots: ShotItem[]) => void;
}

const SHOT_SIZE_OPTIONS = [
  'Extreme Long Shot',
  'Long Shot',
  'Wide Shot',
  'Full Shot',
  'Medium Long Shot',
  'Medium Shot',
  'Medium Close Up',
  'Close Up',
  'Extreme Close Up',
  'Over the Shoulder',
];

const ANGLE_OPTIONS = ['Eye Level', 'High Angle', 'Low Angle', 'Bird Eye View', 'Frog Eye View'];
const MOVEMENT_OPTIONS = ['Static Shot', 'Panning', 'Tilting', 'Push In', 'Pull Out', 'Tracking', 'Follow Shot', 'Arc'];

const DEFAULT_SHOTS: ShotItem[] = [
  {
    id: 'default-shot-1',
    sceneNumber: 1,
    shotNumber: 1,
    subject: 'Lokasi kegiatan',
    description: 'Menampilkan suasana aula & spanduk Pelatihan PAC Fatayat NU Waru',
    shotSize: 'Wide Shot',
    cameraAngle: 'Eye Level',
    cameraMovement: 'Static Shot',
    audio: 'Ambient ruangan + musik pembuka',
    durationSec: 3,
    completed: false,
  },
  {
    id: 'default-shot-2',
    sceneNumber: 2,
    shotNumber: 2,
    subject: 'Peserta mengikuti kegiatan',
    description: 'Peserta menyimak materi dengan ekspresi antusias',
    shotSize: 'Medium Shot',
    cameraAngle: 'Eye Level',
    cameraMovement: 'Panning',
    audio: 'Voice over pembuka',
    durationSec: 5,
    completed: false,
  },
  {
    id: 'default-shot-3',
    sceneNumber: 3,
    shotNumber: 3,
    subject: 'Tangan peserta mencatat',
    description: 'Detail tangan mencatat poin komposisi dan memotret objek praktik',
    shotSize: 'Close Up',
    cameraAngle: 'High Angle',
    cameraMovement: 'Static Shot',
    audio: 'Suara aktivitas alami + musik lembut',
    durationSec: 5,
    completed: false,
  },
];

export function ShotListGenerator({
  initialDraft,
  savedShotLists,
  onBack,
  onSaveShotList,
  onSendToStoryboard,
}: ShotListGeneratorProps) {
  const [title, setTitle] = useState(initialDraft?.title || 'Dokumentasi Pelatihan PAC Fatayat NU Waru');
  const [theme, setTheme] = useState(initialDraft?.theme || 'Pelatihan Fotografi & Videografi Smartphone');
  const [location, setLocation] = useState('Aula Kecamatan Waru');
  const [platform, setPlatform] = useState('Instagram Reels (9:16)');
  const [targetDuration, setTargetDuration] = useState(30);
  const [sceneCount, setSceneCount] = useState(5);

  const [shots, setShots] = useState<ShotItem[]>(initialDraft?.shots || DEFAULT_SHOTS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (initialDraft) {
      setTitle(initialDraft.title);
      setTheme(initialDraft.theme);
      setShots(initialDraft.shots);
      setStatusMessage('Shot list berhasil dimuat otomatis dari rekomendasi/ide konten.');
    }
  }, [initialDraft]);

  const totalDurationSec = calculateTotalDuration(shots);
  const completedCount = shots.filter((s) => s.completed).length;

  const renumberShots = (list: ShotItem[]): ShotItem[] =>
    list.map((item, idx) => ({
      ...item,
      sceneNumber: idx + 1,
      shotNumber: idx + 1,
    }));

  const handleAutoGenerate = () => {
    const generated = generateDefaultShotList({
      title,
      theme,
      location,
      durationSec: targetDuration,
      sceneCount,
    });
    setShots(generated);
    setEditingId(null);
    setStatusMessage(`Berhasil menyusun ${generated.length} adegan otomatis.`);
  };

  const handleAddShot = () => {
    const nextIdx = shots.length + 1;
    const newShot: ShotItem = {
      id: `shot-${Date.now()}`,
      sceneNumber: nextIdx,
      shotNumber: nextIdx,
      subject: 'Subjek Baru',
      description: 'Deskripsi singkat adegan yang direkam',
      shotSize: 'Medium Shot',
      cameraAngle: 'Eye Level',
      cameraMovement: 'Static Shot',
      audio: 'Ambient / Voice Over',
      durationSec: 5,
      completed: false,
    };
    setShots((prev) => [...prev, newShot]);
    setEditingId(newShot.id);
    setStatusMessage('');
  };

  const handleUpdateShot = (id: string, patch: Partial<ShotItem>) => {
    setShots((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const handleDeleteShot = (id: string) => {
    setShots((prev) => renumberShots(prev.filter((s) => s.id !== id)));
    if (editingId === id) setEditingId(null);
  };

  const handleMoveShot = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= shots.length) return;
    const copy = [...shots];
    [copy[index], copy[targetIndex]] = [copy[targetIndex], copy[index]];
    setShots(renumberShots(copy));
  };

  const handleSave = () => {
    const record: SavedShotList = {
      id: `shotlist-${Date.now()}`,
      title: title.trim() || 'Shot List Tanpa Judul',
      theme,
      location,
      platform,
      targetDurationSec: targetDuration,
      shots,
      updatedAt: new Date().toISOString(),
    };
    onSaveShotList(record);
    setStatusMessage('Shot list berhasil disimpan ke My Gallery.');
  };

  const handleExportCsv = () => {
    const csv = exportShotListToCsv(title || 'ShotList', shots);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${(title || 'shot-list').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setStatusMessage('File CSV berhasil diunduh.');
  };

  return (
    <div className="space-y-6 pb-8">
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
              Shot List Generator
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Susun daftar pengambilan gambar otomatis &amp; manual, checklist syuting, export CSV &amp; cetak PDF
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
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
            onClick={handleExportCsv}
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#102030] text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#102030] text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            Print / PDF
          </button>
          <button
            type="button"
            onClick={() => onSendToStoryboard(title, shots)}
            className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
            Kirim ke Storyboard
          </button>
        </div>
      </div>

      {/* Project Config Panel */}
      <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4 no-print">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label htmlFor="sl-title" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Judul Video
            </label>
            <input
              id="sl-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="sl-theme" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Tema
            </label>
            <input
              id="sl-theme"
              type="text"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="sl-location" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Lokasi
            </label>
            <input
              id="sl-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="sl-platform" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Platform
            </label>
            <input
              id="sl-platform"
              type="text"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="sl-dur" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Target Durasi (detik)
            </label>
            <input
              id="sl-dur"
              type="number"
              min={10}
              max={300}
              value={targetDuration}
              onChange={(e) => setTargetDuration(Number(e.target.value))}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono tabular-nums text-[#082B40] dark:text-white"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="sl-count" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Jumlah Adegan (3–10)
            </label>
            <input
              id="sl-count"
              type="number"
              min={3}
              max={10}
              value={sceneCount}
              onChange={(e) => setSceneCount(Number(e.target.value))}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono tabular-nums text-[#082B40] dark:text-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleAutoGenerate}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              Generate Shot List Otomatis
            </button>
            <button
              type="button"
              onClick={handleAddShot}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-[#082B40] dark:text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              Tambah Shot
            </button>
          </div>

          <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 flex items-center gap-4 tabular-nums">
            <span>
              Total Durasi: <strong className="font-mono text-[#005AA9] dark:text-[#00B4D8]">{totalDurationSec} detik</strong>
            </span>
            <span>
              Selesai Syuting: <strong className="font-mono text-[#16A34A]">{completedCount}/{shots.length}</strong>
            </span>
          </div>
        </div>

        {statusMessage && (
          <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 text-xs text-emerald-800 dark:text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
        )}
      </section>

      {/* Printable Header */}
      <div className="hidden print:block mb-4">
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="text-sm">
          Tema: {theme} · Lokasi: {location} · Platform: {platform} · Total Durasi: {totalDurationSec} detik
        </p>
      </div>

      {/* Shot List Table */}
      <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-3 font-semibold">Status</th>
                <th className="py-3 px-3 font-semibold whitespace-nowrap">Sc / Sh</th>
                <th className="py-3 px-3 font-semibold">Subjek &amp; Deskripsi Adegan</th>
                <th className="py-3 px-3 font-semibold">Shot Size</th>
                <th className="py-3 px-3 font-semibold">Angle</th>
                <th className="py-3 px-3 font-semibold">Movement</th>
                <th className="py-3 px-3 font-semibold">Audio</th>
                <th className="py-3 px-3 font-semibold text-right">Durasi</th>
                <th className="py-3 px-3 font-semibold text-right no-print">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {shots.map((shot, idx) => {
                const isEditing = editingId === shot.id;
                return (
                  <tr
                    key={shot.id}
                    className={`${shot.completed ? 'bg-emerald-50/40 dark:bg-emerald-950/15' : ''}`}
                  >
                    <td className="py-3 px-3 align-top">
                      <input
                        type="checkbox"
                        checked={shot.completed}
                        onChange={(e) => handleUpdateShot(shot.id, { completed: e.target.checked })}
                        aria-label={`Tandai Scene ${shot.sceneNumber} selesai`}
                        className="w-5 h-5 rounded accent-[#16A34A] cursor-pointer"
                      />
                    </td>
                    <td className="py-3 px-3 align-top font-mono tabular-nums font-semibold text-[#082B40] dark:text-white whitespace-nowrap">
                      S{shot.sceneNumber} / #{shot.shotNumber}
                    </td>
                    <td className="py-3 px-3 align-top min-w-[210px]">
                      {isEditing ? (
                        <div className="space-y-1.5">
                          <input
                            type="text"
                            value={shot.subject}
                            onChange={(e) => handleUpdateShot(shot.id, { subject: e.target.value })}
                            aria-label="Subjek"
                            className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                          />
                          <textarea
                            rows={2}
                            value={shot.description}
                            onChange={(e) => handleUpdateShot(shot.id, { description: e.target.value })}
                            aria-label="Deskripsi adegan"
                            className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                          />
                        </div>
                      ) : (
                        <>
                          <p className="font-semibold text-[#082B40] dark:text-white">{shot.subject}</p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{shot.description}</p>
                        </>
                      )}
                    </td>
                    <td className="py-3 px-3 align-top">
                      {isEditing ? (
                        <select
                          value={shot.shotSize}
                          onChange={(e) => handleUpdateShot(shot.id, { shotSize: e.target.value })}
                          aria-label="Shot Size"
                          className="px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                        >
                          {SHOT_SIZE_OPTIONS.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="whitespace-nowrap text-slate-700 dark:text-slate-200">{shot.shotSize}</span>
                      )}
                    </td>
                    <td className="py-3 px-3 align-top">
                      {isEditing ? (
                        <select
                          value={shot.cameraAngle}
                          onChange={(e) => handleUpdateShot(shot.id, { cameraAngle: e.target.value })}
                          aria-label="Camera Angle"
                          className="px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                        >
                          {ANGLE_OPTIONS.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="whitespace-nowrap text-slate-700 dark:text-slate-200">{shot.cameraAngle}</span>
                      )}
                    </td>
                    <td className="py-3 px-3 align-top">
                      {isEditing ? (
                        <select
                          value={shot.cameraMovement}
                          onChange={(e) => handleUpdateShot(shot.id, { cameraMovement: e.target.value })}
                          aria-label="Camera Movement"
                          className="px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                        >
                          {MOVEMENT_OPTIONS.map((o) => (
                            <option key={o} value={o}>
                              {o}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <span className="whitespace-nowrap text-slate-700 dark:text-slate-200">{shot.cameraMovement}</span>
                      )}
                    </td>
                    <td className="py-3 px-3 align-top min-w-[140px]">
                      {isEditing ? (
                        <input
                          type="text"
                          value={shot.audio}
                          onChange={(e) => handleUpdateShot(shot.id, { audio: e.target.value })}
                          aria-label="Audio"
                          className="w-full px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs"
                        />
                      ) : (
                        <span className="text-xs text-slate-600 dark:text-slate-300">{shot.audio}</span>
                      )}
                    </td>
                    <td className="py-3 px-3 align-top text-right font-mono tabular-nums whitespace-nowrap">
                      {isEditing ? (
                        <input
                          type="number"
                          min={1}
                          max={120}
                          value={shot.durationSec}
                          onChange={(e) =>
                            handleUpdateShot(shot.id, { durationSec: Math.max(1, Number(e.target.value)) })
                          }
                          aria-label="Durasi detik"
                          className="w-16 px-2 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-right"
                        />
                      ) : (
                        <span>{shot.durationSec} dtk</span>
                      )}
                    </td>
                    <td className="py-3 px-3 align-top text-right whitespace-nowrap no-print">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleMoveShot(idx, -1)}
                          disabled={idx === 0}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                          aria-label={`Pindahkan Scene ${shot.sceneNumber} ke atas`}
                        >
                          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveShot(idx, 1)}
                          disabled={idx === shots.length - 1}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                          aria-label={`Pindahkan Scene ${shot.sceneNumber} ke bawah`}
                        >
                          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(isEditing ? null : shot.id)}
                          className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-[#005AA9] dark:text-[#00B4D8] cursor-pointer"
                          aria-label={isEditing ? `Selesai edit Scene ${shot.sceneNumber}` : `Edit Scene ${shot.sceneNumber}`}
                        >
                          <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteShot(shot.id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 text-[#EF4444] cursor-pointer"
                          aria-label={`Hapus Scene ${shot.sceneNumber}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {savedShotLists.length > 0 && (
        <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 no-print space-y-2">
          <h2 className="text-sm font-semibold text-[#082B40] dark:text-white">
            Muat Shot List Tersimpan ({savedShotLists.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {savedShotLists.map((sl) => (
              <button
                key={sl.id}
                type="button"
                onClick={() => {
                  setTitle(sl.title);
                  setTheme(sl.theme);
                  setLocation(sl.location);
                  setPlatform(sl.platform);
                  setShots(sl.shots);
                  setStatusMessage(`Memuat "${sl.title}"`);
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-medium text-[#082B40] dark:text-slate-100 cursor-pointer"
              >
                {sl.title} ({sl.shots.length} shot)
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
