import { useState } from 'react';
import {
  CheckCircle2,
  FolderOpen,
  Moon,
  ShieldCheck,
  Smartphone,
  Sun,
  Trash2,
  User,
} from 'lucide-react';
import type { ModuleId, ThemeMode } from '../types';
import type { AppProgressSummary } from '../utils/calculations';

interface ProfileViewProps {
  userName: string;
  theme: ThemeMode;
  progress: AppProgressSummary;
  galleryCount: number;
  onUpdateUserName: (name: string) => void;
  onToggleTheme: () => void;
  onNavigate: (moduleId: ModuleId) => void;
  onResetAllData: () => Promise<void>;
}

export function ProfileView({
  userName,
  theme,
  progress,
  galleryCount,
  onUpdateUserName,
  onToggleTheme,
  onNavigate,
  onResetAllData,
}: ProfileViewProps) {
  const [nameInput, setNameInput] = useState(userName);
  const [savedName, setSavedName] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  const hasMediaDevices = typeof navigator !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia);
  const hasMediaRecorder = typeof MediaRecorder !== 'undefined';
  const hasIndexedDB = typeof indexedDB !== 'undefined';
  const isSecure = typeof window !== 'undefined' && window.isSecureContext;

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#082B40] dark:text-white">
          Profil, Etika Digital &amp; Pengaturan
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
          Kelola identitas peserta, mode terang/gelap, galeri lokal, etika privasi, dan reset data
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: User Profile, Theme, Gallery Link */}
        <div className="lg:col-span-6 space-y-5">
          <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h2 className="text-base font-bold text-[#082B40] dark:text-white flex items-center gap-2">
              <User className="w-4 h-4 text-[#005AA9] dark:text-[#00B4D8]" aria-hidden="true" />
              Identitas Peserta
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateUserName(nameInput.trim() || 'Sahabat Kreator');
                setSavedName(true);
                window.setTimeout(() => setSavedName(false), 2000);
              }}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <label htmlFor="profile-name" className="sr-only">
                Nama Panggilan Peserta
              </label>
              <input
                id="profile-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Nama Anda atau Kelompok"
                className="flex-1 min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-[#082B40] dark:text-white"
              />
              <button
                type="submit"
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                Simpan Nama
              </button>
            </form>
            {savedName && (
              <p className="text-xs text-[#16A34A] inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                Nama berhasil diperbarui.
              </p>
            )}

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#082B40] dark:text-white">
                  Tampilan Aplikasi (Light / Dark Mode)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Mode aktif: {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleTheme}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-2 cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
                    Beralih ke Light
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-[#005AA9]" aria-hidden="true" />
                    Beralih ke Dark
                  </>
                )}
              </button>
            </div>
          </section>

          {/* Progress & Gallery Quick Card */}
          <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h2 className="text-base font-bold text-[#082B40] dark:text-white">
              Ringkasan Aktivitas &amp; Galeri Lokal
            </h2>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                <p className="text-xl font-mono tabular-nums font-bold text-[#005AA9] dark:text-[#00B4D8]">
                  {progress.learningPercent}%
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Materi</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                <p className="text-xl font-mono tabular-nums font-bold text-[#16A34A]">
                  {progress.practicePercent}%
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Praktik</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60">
                <p className="text-xl font-mono tabular-nums font-bold text-[#082B40] dark:text-white">
                  {galleryCount}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Item Galeri</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <FolderOpen className="w-4 h-4" aria-hidden="true" />
              Buka My Gallery
            </button>
          </section>

          {/* Device Capability Check */}
          <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-bold text-[#082B40] dark:text-white flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-[#005AA9] dark:text-[#00B4D8]" aria-hidden="true" />
              Dukungan Browser &amp; Perangkat Anda
            </h2>
            <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-200">
              <li className="flex justify-between">
                <span>Konteks Aman (HTTPS / Localhost)</span>
                <strong className={isSecure ? 'text-[#16A34A]' : 'text-[#D97706]'}>
                  {isSecure ? 'Tersedia' : 'Perlu HTTPS'}
                </strong>
              </li>
              <li className="flex justify-between">
                <span>Web Camera API (MediaDevices)</span>
                <strong className={hasMediaDevices ? 'text-[#16A34A]' : 'text-[#D97706]'}>
                  {hasMediaDevices ? 'Didukung' : 'Gunakan Fallback Upload'}
                </strong>
              </li>
              <li className="flex justify-between">
                <span>Rekam Video Web (MediaRecorder)</span>
                <strong className={hasMediaRecorder ? 'text-[#16A34A]' : 'text-[#D97706]'}>
                  {hasMediaRecorder ? 'Didukung' : 'Tidak Tersedia'}
                </strong>
              </li>
              <li className="flex justify-between">
                <span>Penyimpanan Media Lokal (IndexedDB)</span>
                <strong className={hasIndexedDB ? 'text-[#16A34A]' : 'text-[#EF4444]'}>
                  {hasIndexedDB ? 'Aktif Lokal' : 'Tidak Didukung'}
                </strong>
              </li>
            </ul>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
              Web App Manifest disertakan di aplikasi ini. Dukungan instalasi layar utama dan caching offline bergantung pada browser dan lingkungan hosting yang mengizinkan Service Worker.
            </p>
          </section>
        </div>

        {/* Right: Digital Ethics, Privacy & Data Reset */}
        <div className="lg:col-span-6 space-y-5">
          <section className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
            <h2 className="text-base font-bold text-[#082B40] dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#16A34A]" aria-hidden="true" />
              Privasi &amp; Etika Digital Fotografi / Videografi
            </h2>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200 list-disc pl-5 leading-relaxed">
              <li>
                <strong>Penyimpanan 100% Lokal:</strong> Foto, video, shot list, storyboard, dan evaluasi Anda tersimpan hanya di perangkat ini (IndexedDB &amp; localStorage) dan tidak diunggah ke server mana pun.
              </li>
              <li>
                <strong>Izin Kamera &amp; Mikrofon:</strong> Kamera hanya aktif setelah Anda menekan tombol &ldquo;Aktifkan Kamera&rdquo; dan otomatis dimatikan saat Anda meninggalkan halaman kamera.
              </li>
              <li>
                <strong>Hormati Privasi &amp; Izin Publikasi:</strong> Selalu minta persetujuan subjek sebelum memotret atau memublikasikan wajah seseorang di media sosial.
              </li>
              <li>
                <strong>Perlindungan Identitas Anak:</strong> Hindari menampilkan wajah, nama lengkap, atau alamat anak tanpa izin orang tua/wali yang sah.
              </li>
              <li>
                <strong>Karya &amp; Musik Berlisensi:</strong> Gunakan musik bebas royalti serta hindari manipulasi foto/video dokumentasi yang menyesatkan konteks sebenarnya.
              </li>
            </ul>
          </section>

          <section className="bg-white dark:bg-[#102030] rounded-2xl border border-red-200/80 dark:border-red-900/50 p-5 space-y-3">
            <h2 className="text-base font-bold text-[#B91C1C] dark:text-red-300 flex items-center gap-2">
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              Hapus &amp; Reset Semua Data Lokal
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Menghapus seluruh progres materi, tugas praktik, foto/video di My Gallery, ide konten, shot list, storyboard, evaluasi, dan riwayat kuis dari perangkat ini.
            </p>
            <button
              type="button"
              onClick={() => setConfirmResetOpen(true)}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              Reset Semua Data Aplikasi
            </button>
          </section>
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Reset Data"
        >
          <div className="bg-white dark:bg-[#102030] rounded-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-[#082B40] dark:text-white">
              Yakin ingin mereset seluruh data?
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Seluruh progres belajar, foto dan video di galeri lokal, serta proyek tersimpan akan dihapus permanen dari browser ini.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmResetOpen(false)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={async () => {
                  await onResetAllData();
                  setConfirmResetOpen(false);
                }}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
              >
                Ya, Hapus Semua
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
