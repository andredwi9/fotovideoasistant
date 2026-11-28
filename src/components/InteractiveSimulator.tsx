import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Compass,
  Frame,
  Info,
  Move,
  Pause,
  Play,
  RotateCcw,
  Sliders,
  Sun,
} from 'lucide-react';
import {
  calculateExposureMetrics,
  evaluateComposition,
  type CompositionGridMode,
} from '../utils/calculations';
import { GENERATED_IMAGES } from '../data/assets';

interface InteractiveSimulatorProps {
  onBack: () => void;
}

type SimTab = 'exposure' | 'composition' | 'lighting' | 'shot-size' | 'movement';

const SHUTTER_STEPS = [2, 4, 8, 15, 30, 60, 125, 250, 500, 1000];
const APERTURE_STEPS = [1.8, 2.0, 2.8, 4.0, 5.6, 8.0, 11, 16];
const ISO_STEPS = [100, 200, 400, 800, 1600, 3200, 6400];

type LightMode = 'front' | 'side' | 'back' | 'soft' | 'hard';
type ShotSizeId = 'wide' | 'full' | 'medium' | 'close-up' | 'extreme-close-up';
type MovementId = 'pan-left' | 'pan-right' | 'tilt-up' | 'tilt-down' | 'push-in' | 'pull-out' | 'arc';

const SHOT_SIZE_CONFIG: Record<
  ShotSizeId,
  { label: string; scale: number; translateY: number; useCase: string; cropHint: string }
> = {
  wide: {
    label: 'Wide Shot',
    scale: 0.72,
    translateY: 6,
    useCase: 'Memperkenalkan lokasi ruangan, suasana acara, dan lingkungan sekitar subjek.',
    cropHint: 'Subjek utuh tampak kecil dalam ruang luas.',
  },
  full: {
    label: 'Full Shot',
    scale: 1.02,
    translateY: 0,
    useCase: 'Menampilkan tubuh subjek utuh dari kepala sampai kaki serta bahasa tubuhnya.',
    cropHint: 'Kepala hingga kaki terlihat penuh di dalam bingkai.',
  },
  medium: {
    label: 'Medium Shot',
    scale: 1.55,
    translateY: 22,
    useCase: 'Pilihan utama aktivitas peserta, pemateri berbicara, dan interaksi dua orang.',
    cropHint: 'Bingkai memotong di sekitar area pinggang.',
  },
  'close-up': {
    label: 'Close Up',
    scale: 2.45,
    translateY: 46,
    useCase: 'Menangkap ekspresi wajah, senyum haru, atau fokus objek produk UMKM.',
    cropHint: 'Wajah dan bahu mengisi sebagian besar bingkai.',
  },
  'extreme-close-up': {
    label: 'Extreme Close Up',
    scale: 3.7,
    translateY: 60,
    useCase: 'Menyorot detail mikro: mata, jahitan batik, uap makanan, atau ujung pena.',
    cropHint: 'Detail sangat dekat untuk penekanan dramatis.',
  },
};

const MOVEMENT_CONFIG: Record<
  MovementId,
  { label: string; desc: string; tip: string }
> = {
  'pan-left': {
    label: 'Pan Left',
    desc: 'Kamera menoleh mulus dari kanan ke kiri pada satu titik tumpu.',
    tip: 'Putar dari pinggang perlahan, bukan dari pergelangan tangan.',
  },
  'pan-right': {
    label: 'Pan Right',
    desc: 'Kamera menoleh mulus dari kiri ke kanan mengikuti arah baca alami.',
    tip: 'Ideal untuk memperlihatkan barisan peserta pelatihan atau suasana aula.',
  },
  'tilt-up': {
    label: 'Tilt Up',
    desc: 'Kamera mendongak perlahan dari bawah ke atas (misal dari kaki ke wajah atau spanduk).',
    tip: 'Cocok untuk membangun kesan megah atau memperkenalkan tokoh/gedung.',
  },
  'tilt-down': {
    label: 'Tilt Down',
    desc: 'Kamera menunduk perlahan dari atas ke bawah (misal dari wajah ke tangan berkarya).',
    tip: 'Efektif untuk berpindah dari suasana ruangan menuju detail produk di meja.',
  },
  'push-in': {
    label: 'Push In',
    desc: 'Kamera melangkah mendekati subjek secara halus untuk memperkuat emosi.',
    tip: 'Pindahkan berat badan dari kaki belakang ke depan tanpa menghentak.',
  },
  'pull-out': {
    label: 'Pull Out',
    desc: 'Kamera menjauh perlahan dari subjek untuk menutup adegan dan menunjukkan konteks luas.',
    tip: 'Sangat pas digunakan sebagai Closing Shot video 30 detik.',
  },
  arc: {
    label: 'Arc',
    desc: 'Kamera bergerak melingkar mengitari subjek sambil terus mengarah ke titik tengah.',
    tip: 'Kunci fokus pada produk UMKM di meja lalu melangkah menyamping melingkar perlahan.',
  },
};

export function InteractiveSimulator({ onBack }: InteractiveSimulatorProps) {
  const [activeTab, setActiveTab] = useState<SimTab>('exposure');

  // A. Exposure state
  const [isoIdx, setIsoIdx] = useState(1); // 200
  const [shutterIdx, setShutterIdx] = useState(6); // 1/125
  const [apertureIdx, setApertureIdx] = useState(3); // f/4.0

  // B. Composition state
  const [compGrid, setCompGrid] = useState<CompositionGridMode>('rule-of-thirds');
  const [subjectPos, setSubjectPos] = useState({ x: 33.3, y: 33.3 });
  const [isDragging, setIsDragging] = useState(false);
  const compStageRef = useRef<HTMLDivElement | null>(null);

  // C. Lighting state
  const [lightMode, setLightMode] = useState<LightMode>('side');

  // D. Shot Size state
  const [shotSize, setShotSize] = useState<ShotSizeId>('medium');

  // E. Camera Movement state
  const [movement, setMovement] = useState<MovementId>('pan-right');
  const [isPlayingMove, setIsPlayingMove] = useState(true);
  const [moveProgress, setMoveProgress] = useState(0); // 0 to 1 ping-pong

  useEffect(() => {
    if (activeTab !== 'movement' || !isPlayingMove) return;
    let rafId = 0;
    let startTs: number | null = null;
    const cycleMs = 3600;

    const tick = (ts: number) => {
      if (startTs === null) startTs = ts;
      const elapsed = (ts - startTs) % cycleMs;
      const phase = elapsed / cycleMs;
      // Smooth ease-in-out ping-pong
      const tri = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
      const eased = tri * tri * (3 - 2 * tri);
      setMoveProgress(eased);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeTab, isPlayingMove, movement]);

  const iso = ISO_STEPS[isoIdx];
  const shutterDenom = SHUTTER_STEPS[shutterIdx];
  const aperture = APERTURE_STEPS[apertureIdx];
  const exposureMetrics = calculateExposureMetrics(iso, shutterDenom, aperture);

  const compEval = evaluateComposition(subjectPos.x, subjectPos.y, compGrid);

  const updatePointerPos = (clientX: number, clientY: number) => {
    const el = compStageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(8, Math.min(92, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(10, Math.min(90, ((clientY - rect.top) / rect.height) * 100));
    setSubjectPos({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
  };

  // Compute movement CSS transform for viewport preview
  const getMovementTransform = () => {
    const p = moveProgress;
    switch (movement) {
      case 'pan-left':
        return `scale(1.25) translateX(${(p * 16 - 8).toFixed(2)}%)`;
      case 'pan-right':
        return `scale(1.25) translateX(${(8 - p * 16).toFixed(2)}%)`;
      case 'tilt-up':
        return `scale(1.25) translateY(${(p * 16 - 8).toFixed(2)}%)`;
      case 'tilt-down':
        return `scale(1.25) translateY(${(8 - p * 16).toFixed(2)}%)`;
      case 'push-in':
        return `scale(${(1.0 + p * 0.42).toFixed(3)})`;
      case 'pull-out':
        return `scale(${(1.42 - p * 0.42).toFixed(3)})`;
      case 'arc':
        return `scale(1.22) translateX(${((p - 0.5) * 18).toFixed(2)}%) rotate(${((0.5 - p) * 3.5).toFixed(2)}deg)`;
    }
  };

  const tabs: { id: SimTab; label: string; icon: typeof Sliders }[] = [
    { id: 'exposure', label: 'A. Exposure', icon: Sliders },
    { id: 'composition', label: 'B. Composition', icon: Compass },
    { id: 'lighting', label: 'C. Lighting', icon: Sun },
    { id: 'shot-size', label: 'D. Shot Size', icon: Frame },
    { id: 'movement', label: 'E. Camera Movement', icon: Move },
  ];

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
              Interactive Simulator
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Latih 5 teknik inti fotografi &amp; videografi secara langsung tanpa membutuhkan kamera
            </p>
          </div>
        </div>
      </div>

      {/* Simulator Tab Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#005AA9] text-white'
                  : 'bg-white dark:bg-[#102030] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#005AA9]'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* ================= A. EXPOSURE SIMULATOR ================= */}
      {activeTab === 'exposure' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Visual Stage */}
          <div className="lg:col-span-7 bg-[#082B40] rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="relative rounded-xl overflow-hidden bg-slate-950 aspect-[4/3]">
              {/* Background layer affected by Aperture bokeh + brightness */}
              <img
                src={GENERATED_IMAGES.exposureScene}
                alt="Simulasi eksposur suasana meja kopi UMKM dekat jendela"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-150"
                style={{
                  filter: `brightness(${exposureMetrics.brightnessCss}) blur(${(exposureMetrics.backgroundBlurPx * 0.45).toFixed(2)}px)`,
                }}
              />

              {/* Sharp foreground subject cutout simulation (affected by brightness + motion blur, less DOF blur) */}
              <div
                className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none overflow-hidden"
                style={{
                  maskImage: 'radial-gradient(ellipse 68% 82% at 55% 85%, black 55%, transparent 100%)',
                  WebkitMaskImage: 'radial-gradient(ellipse 68% 82% at 55% 85%, black 55%, transparent 100%)',
                }}
              >
                <img
                  src={GENERATED_IMAGES.exposureScene}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="w-full h-[182%] -mt-[45%] object-cover transition-all duration-150"
                  style={{
                    filter: `brightness(${exposureMetrics.brightnessCss}) blur(${(exposureMetrics.motionBlurPx * 0.45).toFixed(2)}px)`,
                  }}
                />
              </div>

              {/* Moving fan/motion indicator badge affected by Shutter Speed motion blur */}
              <div
                className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-slate-900/75 text-white text-xs font-mono tabular-nums"
                style={{ filter: `blur(${(exposureMetrics.motionBlurPx * 0.35).toFixed(2)}px)` }}
              >
                Gerak Objek · Blur {exposureMetrics.motionBlurPx.toFixed(1)}px
              </div>

              {/* ISO Noise Grain Overlay */}
              {exposureMetrics.noiseOpacity > 0 && (
                <div
                  className="pointer-events-none absolute inset-0 mix-blend-overlay"
                  style={{
                    opacity: exposureMetrics.noiseOpacity,
                    backgroundImage:
                      'repeating-radial-gradient(circle at 20% 30%, rgba(255,255,255,0.65) 0, rgba(0,0,0,0.65) 1px, transparent 2px)',
                    backgroundSize: '4px 4px',
                  }}
                />
              )}

              {/* Educational Exposure Status Banner */}
              <div className="absolute bottom-3 left-3 right-3 bg-[#082B40]/88 backdrop-blur-sm text-white rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 font-semibold">
                  <span
                    className={
                      exposureMetrics.status === 'Balanced Exposure'
                        ? 'text-emerald-400'
                        : exposureMetrics.status === 'Underexposure'
                          ? 'text-amber-400'
                          : 'text-red-400'
                    }
                  >
                    ● {exposureMetrics.status}
                  </span>
                  <span className="text-slate-300">· {exposureMetrics.statusLabelId}</span>
                </div>
                <span className="font-mono tabular-nums text-[#7DD3FC]">
                  EV {exposureMetrics.evDelta > 0 ? `+${exposureMetrics.evDelta}` : exposureMetrics.evDelta}
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
              <Info className="w-4 h-4 text-[#00B4D8] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                Catatan edukatif: Tampilan ini merupakan <strong>simulasi pembelajaran visual</strong> untuk membantu memahami hubungan ISO, Shutter Speed, dan Aperture, bukan perhitungan optik sensor kamera yang sepenuhnya eksak.
              </span>
            </p>
          </div>

          {/* Control Deck */}
          <div className="lg:col-span-5 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#082B40] dark:text-white">
                Kontrol Segitiga Eksposur
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIsoIdx(1);
                  setShutterIdx(6);
                  setApertureIdx(3);
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            {/* ISO Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="sim-iso" className="font-semibold text-[#082B40] dark:text-white">
                  ISO (Sensitivitas &amp; Noise)
                </label>
                <span className="font-mono tabular-nums font-bold text-[#005AA9] dark:text-[#00B4D8]">
                  ISO {iso}
                </span>
              </div>
              <input
                id="sim-iso"
                type="range"
                min={0}
                max={ISO_STEPS.length - 1}
                step={1}
                value={isoIdx}
                onChange={(e) => setIsoIdx(Number(e.target.value))}
                className="w-full h-2 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span>100 (Bersih)</span>
                <span>Noise: {Math.round(exposureMetrics.noiseOpacity * 100)}%</span>
                <span>6400 (Bintik)</span>
              </div>
            </div>

            {/* Shutter Speed Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="sim-shutter" className="font-semibold text-[#082B40] dark:text-white">
                  Shutter Speed (Gerak &amp; Blur)
                </label>
                <span className="font-mono tabular-nums font-bold text-[#005AA9] dark:text-[#00B4D8]">
                  1/{shutterDenom}s
                </span>
              </div>
              <input
                id="sim-shutter"
                type="range"
                min={0}
                max={SHUTTER_STEPS.length - 1}
                step={1}
                value={shutterIdx}
                onChange={(e) => setShutterIdx(Number(e.target.value))}
                className="w-full h-2 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span>1/2s (Motion Blur)</span>
                <span>1/125s</span>
                <span>1/1000s (Tajam)</span>
              </div>
            </div>

            {/* Aperture Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="sim-aperture" className="font-semibold text-[#082B40] dark:text-white">
                  Aperture (Depth of Field / Bokeh)
                </label>
                <span className="font-mono tabular-nums font-bold text-[#005AA9] dark:text-[#00B4D8]">
                  f/{aperture}
                </span>
              </div>
              <input
                id="sim-aperture"
                type="range"
                min={0}
                max={APERTURE_STEPS.length - 1}
                step={1}
                value={apertureIdx}
                onChange={(e) => setApertureIdx(Number(e.target.value))}
                className="w-full h-2 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                <span>f/1.8 (Latar Kabur)</span>
                <span>Bokeh: {Math.round((exposureMetrics.backgroundBlurPx / 7.5) * 100)}%</span>
                <span>f/16 (Semua Tajam)</span>
              </div>
            </div>

            {/* Live Feedback Summary */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">
                Evaluasi Pengaturan Saat Ini
              </p>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {exposureMetrics.advice}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= B. COMPOSITION SIMULATOR ================= */}
      {activeTab === 'composition' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#082B40] rounded-2xl p-4 sm:p-5 space-y-3">
            <div
              ref={compStageRef}
              onPointerDown={(e) => {
                setIsDragging(true);
                updatePointerPos(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (isDragging) updatePointerPos(e.clientX, e.clientY);
              }}
              onPointerUp={() => setIsDragging(false)}
              onPointerLeave={() => setIsDragging(false)}
              className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-gradient-to-b from-[#0E3A5D] via-[#134E7A] to-[#082B40] select-none touch-none cursor-crosshair border border-white/15"
              data-testid="composition-stage"
            >
              {/* Decorative horizon & landscape silhouettes */}
              <div className="absolute inset-x-0 bottom-0 h-[34%] bg-[#092336]/75" />
              <div className="absolute left-[10%] bottom-[34%] w-24 h-16 rounded-t-full bg-[#0C3554]/80" />
              <div className="absolute right-[12%] bottom-[34%] w-32 h-20 rounded-t-full bg-[#0C3554]/70" />

              {/* Grid Overlay SVG */}
              <svg className="pointer-events-none absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {compGrid === 'rule-of-thirds' && (
                  <>
                    <line x1="33.33" y1="0" x2="33.33" y2="100" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.4" />
                    <line x1="66.67" y1="0" x2="66.67" y2="100" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.4" />
                    <line x1="0" y1="33.33" x2="100" y2="33.33" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.4" />
                    <line x1="0" y1="66.67" x2="100" y2="66.67" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.4" />
                    {[
                      [33.33, 33.33],
                      [66.67, 33.33],
                      [33.33, 66.67],
                      [66.67, 66.67],
                    ].map(([px, py], i) => (
                      <circle key={i} cx={px} cy={py} r="1.4" fill="#00B4D8" />
                    ))}
                  </>
                )}
                {compGrid === 'center' && (
                  <>
                    <line x1="50" y1="0" x2="50" y2="100" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.4" strokeDasharray="2 2" />
                    <line x1="0" y1="50" x2="100" y2="50" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="0.4" strokeDasharray="2 2" />
                    <circle cx="50" cy="50" r="6" fill="none" stroke="#00B4D8" strokeWidth="0.6" />
                  </>
                )}
                {compGrid === 'symmetry' && (
                  <>
                    <line x1="50" y1="0" x2="50" y2="100" stroke="#00B4D8" strokeWidth="0.7" />
                    <line x1="0" y1="50" x2="100" y2="50" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.4" strokeDasharray="2 2" />
                  </>
                )}
                {compGrid === 'golden-ratio' && (
                  <>
                    <line x1="38.2" y1="0" x2="38.2" y2="100" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="0.45" />
                    <line x1="61.8" y1="0" x2="61.8" y2="100" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="0.45" />
                    <line x1="0" y1="38.2" x2="100" y2="38.2" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="0.45" />
                    <line x1="0" y1="61.8" x2="100" y2="61.8" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="0.45" />
                  </>
                )}
              </svg>

              {/* Draggable Subject Object */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none"
                style={{ left: `${subjectPos.x}%`, top: `${subjectPos.y}%` }}
              >
                <div className="w-12 h-12 rounded-full bg-[#F59E0B] border-3 border-white shadow-lg flex items-center justify-center text-[#082B40] font-bold text-xs">
                  Subjek
                </div>
                <div className="w-14 h-9 -mt-1 rounded-t-2xl bg-[#00B4D8] border-2 border-white/80" />
              </div>

              <div className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-[#082B40]/85 text-white text-xs">
                Geser atau ketuk area bingkai untuk memindahkan subjek
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#082B40] dark:text-white">
                Pengaturan Komposisi
              </h2>
              <button
                type="button"
                onClick={() => {
                  setCompGrid('rule-of-thirds');
                  setSubjectPos({ x: 33.3, y: 33.3 });
                }}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ['rule-of-thirds', 'Rule of Thirds'],
                  ['center', 'Center Composition'],
                  ['symmetry', 'Symmetry'],
                  ['golden-ratio', 'Golden Ratio'],
                ] as [CompositionGridMode, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCompGrid(id)}
                  className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    compGrid === id
                      ? 'bg-[#005AA9] border-[#005AA9] text-white'
                      : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Accessible position sliders for precision / keyboard users */}
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <label htmlFor="comp-x" className="font-medium text-slate-700 dark:text-slate-200">
                    Posisi Horizontal (X)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-[#005AA9] dark:text-[#00B4D8]">
                    {subjectPos.x}%
                  </span>
                </div>
                <input
                  id="comp-x"
                  type="range"
                  min={10}
                  max={90}
                  step={0.5}
                  value={subjectPos.x}
                  onChange={(e) => setSubjectPos((p) => ({ ...p, x: Number(e.target.value) }))}
                  className="w-full h-2"
                />
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <label htmlFor="comp-y" className="font-medium text-slate-700 dark:text-slate-200">
                    Posisi Vertikal (Y)
                  </label>
                  <span className="font-mono tabular-nums font-semibold text-[#005AA9] dark:text-[#00B4D8]">
                    {subjectPos.y}%
                  </span>
                </div>
                <input
                  id="comp-y"
                  type="range"
                  min={12}
                  max={88}
                  step={0.5}
                  value={subjectPos.y}
                  onChange={(e) => setSubjectPos((p) => ({ ...p, y: Number(e.target.value) }))}
                  className="w-full h-2"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span
                  className={
                    compEval.quality === 'Sangat Baik'
                      ? 'text-[#16A34A]'
                      : compEval.quality === 'Cukup Baik'
                        ? 'text-[#D97706]'
                        : 'text-[#EF4444]'
                  }
                >
                  Status: {compEval.quality}
                </span>
                <span className="font-mono tabular-nums text-[#005AA9] dark:text-[#00B4D8]">
                  Keselarasan {compEval.score}/100
                </span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {compEval.feedback}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= C. LIGHTING SIMULATOR ================= */}
      {activeTab === 'lighting' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#082B40] rounded-2xl p-5">
            <svg viewBox="0 0 420 270" className="w-full rounded-xl bg-[#0B1E2E]" role="img" aria-label={`Simulasi pencahayaan ${lightMode}`}>
              <defs>
                <radialGradient id="frontGrad" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#FEF3C7" />
                  <stop offset="100%" stopColor="#D97706" />
                </radialGradient>
                <linearGradient id="sideGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FEF3C7" />
                  <stop offset="52%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#1E293B" />
                </linearGradient>
                <radialGradient id="backGrad" cx="50%" cy="50%" r="52%">
                  <stop offset="0%" stopColor="#0F172A" />
                  <stop offset="76%" stopColor="#1E293B" />
                  <stop offset="100%" stopColor="#FDE68A" />
                </radialGradient>
                <linearGradient id="softGrad" x1="0%" y1="0%" x2="100%" y2="40%">
                  <stop offset="0%" stopColor="#FFFBEB" />
                  <stop offset="65%" stopColor="#FCD34D" />
                  <stop offset="100%" stopColor="#64748B" />
                </linearGradient>
                <linearGradient id="hardGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="48%" stopColor="#F59E0B" />
                  <stop offset="52%" stopColor="#0F172A" />
                  <stop offset="100%" stopColor="#020617" />
                </linearGradient>
              </defs>

              {/* Studio floor */}
              <rect x="0" y="196" width="420" height="74" fill="#102C42" />

              {/* Back glow when backlight */}
              {lightMode === 'back' && (
                <circle cx="210" cy="118" r="78" fill="#FDE68A" opacity="0.28" />
              )}

              {/* Light Source indicator */}
              {lightMode === 'front' && (
                <g>
                  <circle cx="210" cy="36" r="16" fill="#FDE68A" />
                  <text x="210" y="16" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="600">Cahaya Depan (Front)</text>
                </g>
              )}
              {(lightMode === 'side' || lightMode === 'soft' || lightMode === 'hard') && (
                <g>
                  {lightMode === 'soft' ? (
                    <rect x="28" y="64" width="22" height="106" rx="6" fill="#FFFBEB" opacity="0.9" />
                  ) : (
                    <circle cx="46" cy="110" r={lightMode === 'hard' ? 12 : 18} fill="#FDE68A" />
                  )}
                  <line x1="68" y1="95" x2="145" y2="105" stroke="#FDE68A" strokeWidth={lightMode === 'hard' ? 2.5 : 1.5} strokeDasharray="4 4" />
                  <line x1="68" y1="120" x2="145" y2="120" stroke="#FDE68A" strokeWidth={lightMode === 'hard' ? 2.5 : 1.5} strokeDasharray="4 4" />
                  <text x="58" y="48" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="600">
                    {lightMode === 'soft' ? 'Jendela / Diffuser' : lightMode === 'hard' ? 'Lampu Keras' : 'Cahaya Samping'}
                  </text>
                </g>
              )}
              {lightMode === 'back' && (
                <g>
                  <circle cx="210" cy="84" r="24" fill="#FDE68A" />
                  <text x="210" y="28" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="600">Cahaya di Belakang Subjek (Backlight)</text>
                </g>
              )}

              {/* Cast Shadow */}
              <ellipse
                cx={lightMode === 'front' ? 210 : lightMode === 'back' ? 210 : 272}
                cy={lightMode === 'back' ? 226 : 210}
                rx={lightMode === 'hard' ? 56 : lightMode === 'soft' ? 74 : 62}
                ry={lightMode === 'back' ? 18 : 13}
                fill="#020617"
                opacity={lightMode === 'soft' ? 0.35 : lightMode === 'hard' ? 0.85 : 0.6}
              />

              {/* Subject Head & Shoulders */}
              <circle
                cx="210"
                cy="112"
                r="38"
                fill={`url(#${lightMode}Grad)`}
                stroke={lightMode === 'back' ? '#FDE68A' : 'none'}
                strokeWidth={lightMode === 'back' ? 3 : 0}
              />
              <path
                d="M154 206 C154 152 266 152 266 206 Z"
                fill={lightMode === 'back' ? '#0F172A' : '#005AA9'}
                stroke={lightMode === 'back' ? '#FDE68A' : 'none'}
                strokeWidth={lightMode === 'back' ? 2.5 : 0}
              />
            </svg>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#082B40] dark:text-white">
                Pilih Arah &amp; Kualitas Cahaya
              </h2>
              <button
                type="button"
                onClick={() => setLightMode('side')}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {(
                [
                  ['front', 'Front Light'],
                  ['side', 'Side Light'],
                  ['back', 'Back Light'],
                  ['soft', 'Soft Light'],
                  ['hard', 'Hard Light'],
                ] as [LightMode, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setLightMode(id)}
                  className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    lightMode === id
                      ? 'bg-[#005AA9] border-[#005AA9] text-white'
                      : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2 text-sm">
              <p className="font-semibold text-[#005AA9] dark:text-[#00B4D8]">
                {lightMode === 'front' && 'Front Light — Merata & Cerah'}
                {lightMode === 'side' && 'Side Light — Berdimensi & Bertekstur'}
                {lightMode === 'back' && 'Back Light — Siluet & Cahaya Tepi (Rim Light)'}
                {lightMode === 'soft' && 'Soft Light — Bayangan Halus Ramah Pemula'}
                {lightMode === 'hard' && 'Hard Light — Bayangan Tajam & Kontras Tinggi'}
              </p>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {lightMode === 'front' &&
                  'Sumber cahaya di depan subjek menerangi wajah secara merata dan mengurangi bayangan keras. Sangat aman untuk dokumentasi formal dan tutorial.'}
                {lightMode === 'side' &&
                  'Cahaya dari samping 45° menciptakan sisi terang dan gelap alami sehingga potret manusia, produk batik, dan makanan tampak hidup tiga dimensi.'}
                {lightMode === 'back' &&
                  'Cahaya dari belakang subjek membentuk garis terang di tepi jilbab/bahu (rim light) atau siluet. Tambahkan reflektor putih di depan bila wajah ingin tetap terang.'}
                {lightMode === 'soft' &&
                  'Dihasilkan oleh jendela besar, tirai putih tipis, atau langit mendung. Peralihan terang ke gelap sangat halus dan flattering untuk semua subjek.'}
                {lightMode === 'hard' &&
                  'Dihasilkan oleh matahari terik siang hari atau lampu kecil langsung. Garis bayangan sangat tegas—cocok untuk konsep dramatis, namun kurang ideal untuk potret biasa.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= D. SHOT SIZE SIMULATOR ================= */}
      {activeTab === 'shot-size' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#082B40] rounded-2xl p-5">
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-gradient-to-b from-[#0E3A5D] to-[#082336] border border-white/15">
              {/* Same illustrated subject scaled smoothly according to Shot Size */}
              <div
                className="w-full h-full flex items-center justify-center transition-transform duration-300 ease-out"
                style={{
                  transform: `scale(${SHOT_SIZE_CONFIG[shotSize].scale}) translateY(${SHOT_SIZE_CONFIG[shotSize].translateY}%)`,
                }}
              >
                <svg viewBox="0 0 320 220" className="w-full h-full" role="img" aria-label={`Simulasi ${SHOT_SIZE_CONFIG[shotSize].label}`}>
                  {/* Room backdrop */}
                  <rect x="20" y="20" width="90" height="74" rx="4" fill="#1D5D8F" opacity="0.45" />
                  <rect x="210" y="24" width="88" height="62" rx="4" fill="#1D5D8F" opacity="0.35" />
                  <rect x="0" y="182" width="320" height="38" fill="#0B2E47" />
                  {/* Full human subject */}
                  {/* Hijab / Head */}
                  <circle cx="160" cy="64" r="21" fill="#005AA9" />
                  <circle cx="160" cy="63" r="14" fill="#FDE68A" />
                  {/* Eyes & smile */}
                  <circle cx="155" cy="60" r="1.8" fill="#082B40" />
                  <circle cx="165" cy="60" r="1.8" fill="#082B40" />
                  <path d="M155 67 Q160 71 165 67" fill="none" stroke="#082B40" strokeWidth="1.6" strokeLinecap="round" />
                  {/* Torso */}
                  <path d="M132 138 C132 88 188 88 188 138 Z" fill="#00B4D8" />
                  {/* Notebook in hands */}
                  <rect x="148" y="106" width="24" height="18" rx="3" fill="#FFFFFF" />
                  {/* Lower body / legs */}
                  <rect x="142" y="138" width="15" height="46" rx="4" fill="#0F2E46" />
                  <rect x="163" y="138" width="15" height="46" rx="4" fill="#0F2E46" />
                </svg>
              </div>

              <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-[#082B40]/90 text-white text-xs font-semibold">
                {SHOT_SIZE_CONFIG[shotSize].label}
              </div>
              <div className="absolute bottom-3 left-3 right-3 px-3 py-2 rounded-lg bg-[#082B40]/85 text-slate-200 text-xs">
                {SHOT_SIZE_CONFIG[shotSize].cropHint}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#082B40] dark:text-white">
                Pilih Ukuran Bingkai (Shot Size)
              </h2>
              <button
                type="button"
                onClick={() => setShotSize('medium')}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>

            <div className="space-y-2">
              {(Object.keys(SHOT_SIZE_CONFIG) as ShotSizeId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setShotSize(id)}
                  className={`w-full text-left min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                    shotSize === id
                      ? 'bg-[#005AA9] border-[#005AA9] text-white'
                      : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#005AA9]'
                  }`}
                >
                  {SHOT_SIZE_CONFIG[id].label}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 text-sm">
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8] mb-1">
                Kapan Menggunakan {SHOT_SIZE_CONFIG[shotSize].label}?
              </p>
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {SHOT_SIZE_CONFIG[shotSize].useCase}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= E. CAMERA MOVEMENT SIMULATOR ================= */}
      {activeTab === 'movement' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-[#082B40] rounded-2xl p-5 space-y-4">
            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-slate-950 border border-white/15">
              <img
                src={GENERATED_IMAGES.eventDocumentary}
                alt={`Simulasi gerakan kamera ${MOVEMENT_CONFIG[movement].label}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover will-change-transform"
                style={{ transform: getMovementTransform() }}
              />
              {/* Viewfinder framing corners */}
              <div className="pointer-events-none absolute inset-4 border border-white/30 rounded-lg" />
              <div className="absolute top-3 left-3 px-3 py-1.5 rounded-lg bg-[#082B40]/90 text-white text-xs font-semibold">
                {MOVEMENT_CONFIG[movement].label} · {isPlayingMove ? 'Aktif' : 'Dijeda'}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlayingMove((p) => !p)}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-[#00B4D8] hover:bg-[#009FC0] text-[#082B40] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {isPlayingMove ? (
                    <>
                      <Pause className="w-4 h-4" aria-hidden="true" />
                      Jeda Animasi
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" aria-hidden="true" />
                      Putar Animasi
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMovement('pan-right');
                    setMoveProgress(0);
                    setIsPlayingMove(true);
                  }}
                  className="min-h-[42px] px-3.5 py-2 rounded-xl bg-white/12 hover:bg-white/20 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Reset
                </button>
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-300">
                Posisi Gerak: {Math.round(moveProgress * 100)}%
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
            <h2 className="text-base font-bold text-[#082B40] dark:text-white">
              Pilih Gerakan Kamera (7 Teknik)
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(MOVEMENT_CONFIG) as MovementId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setMovement(id);
                    setIsPlayingMove(true);
                  }}
                  className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    movement === id
                      ? 'bg-[#005AA9] border-[#005AA9] text-white'
                      : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#005AA9]'
                  }`}
                >
                  {MOVEMENT_CONFIG[id].label}
                </button>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-2 text-sm">
              <p className="font-semibold text-[#005AA9] dark:text-[#00B4D8]">
                {MOVEMENT_CONFIG[movement].label}
              </p>
              <p className="text-slate-700 dark:text-slate-200">{MOVEMENT_CONFIG[movement].desc}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                <strong>Tips Praktik:</strong> {MOVEMENT_CONFIG[movement].tip}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
