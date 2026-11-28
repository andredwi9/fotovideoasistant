import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  CircleDot,
  FlipHorizontal,
  Grid,
  Image as ImageIcon,
  Info,
  RefreshCw,
  RotateCcw,
  Save,
  Smartphone,
  Square,
  Upload,
  Video,
} from 'lucide-react';
import type {
  AspectRatioType,
  CameraObjectGuideId,
  CameraOverlayType,
  GalleryMediaItem,
} from '../types';
import { CAMERA_OBJECT_GUIDES, GENERATED_IMAGES } from '../data/assets';
import { saveMediaItem } from '../utils/storage';

interface CameraAssistantProps {
  initialPreset?: {
    guideId?: CameraObjectGuideId;
    overlay?: CameraOverlayType;
    aspectRatio?: AspectRatioType;
    linkedTaskId?: string;
  };
  onBack: () => void;
  onMediaSaved: (item: GalleryMediaItem) => void;
}

const OVERLAY_OPTIONS: { id: CameraOverlayType; label: string }[] = [
  { id: 'rule-of-thirds', label: 'Rule of Thirds' },
  { id: 'center', label: 'Center Grid' },
  { id: 'symmetry', label: 'Symmetry Grid' },
  { id: 'golden-ratio', label: 'Golden Ratio' },
  { id: 'portrait', label: 'Portrait Framing' },
  { id: 'product', label: 'Product Guide' },
  { id: 'headroom', label: 'Headroom Guide' },
  { id: 'none', label: 'Tanpa Grid' },
];

const ASPECT_OPTIONS: { id: AspectRatioType; cssAspect: string; ratioNum: number }[] = [
  { id: '4:3', cssAspect: '4 / 3', ratioNum: 4 / 3 },
  { id: '1:1', cssAspect: '1 / 1', ratioNum: 1 },
  { id: '16:9', cssAspect: '16 / 9', ratioNum: 16 / 9 },
  { id: '9:16', cssAspect: '9 / 16', ratioNum: 9 / 16 },
];

function drawOverlayOnCanvas(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  overlay: CameraOverlayType
) {
  ctx.clearRect(0, 0, w, h);
  if (overlay === 'none') return;

  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.lineWidth = 1.5;

  if (overlay === 'rule-of-thirds') {
    const x1 = w / 3;
    const x2 = (w * 2) / 3;
    const y1 = h / 3;
    const y2 = (h * 2) / 3;
    ctx.beginPath();
    ctx.moveTo(x1, 0);
    ctx.lineTo(x1, h);
    ctx.moveTo(x2, 0);
    ctx.lineTo(x2, h);
    ctx.moveTo(0, y1);
    ctx.lineTo(w, y1);
    ctx.moveTo(0, y2);
    ctx.lineTo(w, y2);
    ctx.stroke();

    ctx.fillStyle = '#00B4D8';
    for (const [px, py] of [
      [x1, y1],
      [x2, y1],
      [x1, y2],
      [x2, y2],
    ]) {
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (overlay === 'center') {
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = '#00B4D8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.08, 0, Math.PI * 2);
    ctx.stroke();
  } else if (overlay === 'symmetry') {
    ctx.strokeStyle = '#00B4D8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(w * 0.25, 0);
    ctx.lineTo(w * 0.25, h);
    ctx.moveTo(w * 0.75, 0);
    ctx.lineTo(w * 0.75, h);
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();
  } else if (overlay === 'golden-ratio') {
    const x1 = w * 0.382;
    const x2 = w * 0.618;
    const y1 = h * 0.382;
    const y2 = h * 0.618;
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.85)';
    ctx.beginPath();
    ctx.moveTo(x1, 0);
    ctx.lineTo(x1, h);
    ctx.moveTo(x2, 0);
    ctx.lineTo(x2, h);
    ctx.moveTo(0, y1);
    ctx.lineTo(w, y1);
    ctx.moveTo(0, y2);
    ctx.lineTo(w, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x2, y1, Math.min(w, h) * 0.22, Math.PI * 0.5, Math.PI * 1.5);
    ctx.stroke();
  } else if (overlay === 'portrait') {
    ctx.strokeStyle = '#00B4D8';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    // Eye line at 1/3
    ctx.beginPath();
    ctx.moveTo(w * 0.15, h * 0.33);
    ctx.lineTo(w * 0.85, h * 0.33);
    ctx.stroke();
    // Face oval
    ctx.beginPath();
    ctx.ellipse(w / 2, h * 0.36, Math.min(w, h) * 0.16, Math.min(w, h) * 0.21, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Shoulders arc
    ctx.beginPath();
    ctx.arc(w / 2, h * 0.92, Math.min(w, h) * 0.38, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(8,43,64,0.75)';
    ctx.fillRect(10, h * 0.33 - 18, 96, 18);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 11px sans-serif';
    ctx.fillText('Garis Mata 1/3', 16, h * 0.33 - 5);
  } else if (overlay === 'product') {
    const padX = w * 0.16;
    const padY = h * 0.16;
    ctx.strokeStyle = '#00B4D8';
    ctx.lineWidth = 2;
    ctx.strokeRect(padX, padY, w - padX * 2, h - padY * 2);
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.beginPath();
    ctx.moveTo(w / 2, padY);
    ctx.lineTo(w / 2, h - padY);
    ctx.moveTo(padX, h * 0.78);
    ctx.lineTo(w - padX, h * 0.78);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(8,43,64,0.75)';
    ctx.fillRect(padX + 6, padY + 6, 126, 20);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 11px sans-serif';
    ctx.fillText('Area Aman Produk', padX + 12, padY + 20);
  } else if (overlay === 'headroom') {
    // Top headroom band 12%
    ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
    ctx.fillRect(0, 0, w, h * 0.13);
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.13);
    ctx.lineTo(w, h * 0.13);
    ctx.stroke();
    ctx.strokeStyle = '#00B4D8';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(0, h * 0.33);
    ctx.lineTo(w, h * 0.33);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(8,43,64,0.82)';
    ctx.fillRect(10, 8, 156, 20);
    ctx.fillStyle = '#FDE68A';
    ctx.font = '600 11px sans-serif';
    ctx.fillText('Batas Headroom (10–15%)', 16, 22);
  }

  ctx.restore();
}

export function CameraAssistant({
  initialPreset,
  onBack,
  onMediaSaved,
}: CameraAssistantProps) {
  const [selectedGuideId, setSelectedGuideId] = useState<CameraObjectGuideId>(
    initialPreset?.guideId || 'manusia'
  );
  const [overlay, setOverlay] = useState<CameraOverlayType>(
    initialPreset?.overlay || 'rule-of-thirds'
  );
  const [aspectRatio, setAspectRatio] = useState<AspectRatioType>(
    initialPreset?.aspectRatio || '4:3'
  );
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');

  const [cameraState, setCameraState] = useState<'idle' | 'starting' | 'active' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [capturedPhotoUrl, setCapturedPhotoUrl] = useState<string | null>(null);
  const [capturedBlob, setCapturedBlob] = useState<Blob | null>(null);
  const [fallbackImageUrl, setFallbackImageUrl] = useState<string>(GENERATED_IMAGES.exposureScene);
  const [isUsingUploadedFallback, setIsUsingUploadedFallback] = useState(false);

  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [recordedVideoUrl, setRecordedVideoUrl] = useState<string | null>(null);
  const [recordedVideoBlob, setRecordedVideoBlob] = useState<Blob | null>(null);
  const [saveFeedback, setSaveFeedback] = useState('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<number | null>(null);

  const activeGuide =
    CAMERA_OBJECT_GUIDES.find((g) => g.id === selectedGuideId) || CAMERA_OBJECT_GUIDES[0];
  const activeAspectObj =
    ASPECT_OPTIONS.find((a) => a.id === aspectRatio) || ASPECT_OPTIONS[0];

  const stopCameraStream = useCallback(() => {
    if (recordTimerRef.current) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      try {
        recorderRef.current.stop();
      } catch {
        // Ignore
      }
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsRecording(false);
  }, []);

  // Always stop camera when leaving the Camera Assistant page
  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, [stopCameraStream]);

  // Draw canvas overlay whenever overlay or aspect changes
  useEffect(() => {
    const canvas = overlayCanvasRef.current;
    if (!canvas) return;
    const width = 640;
    const height = Math.round(width / activeAspectObj.ratioNum);
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      drawOverlayOnCanvas(ctx, width, height, overlay);
    }
  }, [overlay, activeAspectObj.ratioNum]);

  const startCamera = async (requestedFacing: 'environment' | 'user' = facingMode) => {
    stopCameraStream();
    setSaveFeedback('');
    setErrorMessage('');

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraState('error');
      setErrorMessage(
        'Browser atau lingkungan ini tidak mendukung Web MediaDevices API (atau tidak berada pada konteks aman HTTPS). Anda tetap dapat mengunggah foto atau menggunakan kamera bawaan smartphone di bawah.'
      );
      return;
    }

    setCameraState('starting');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: requestedFacing },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => undefined);
      }
      setCameraState('active');
    } catch (err) {
      setCameraState('error');
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setErrorMessage(
          'Izin akses kamera ditolak. Aktifkan izin kamera pada pengaturan browser lalu klik "Coba Kembali", atau gunakan fitur Unggah / Kamera Bawaan HP.'
        );
      } else if (name === 'NotFoundError') {
        setErrorMessage(
          'Perangkat kamera tidak ditemukan pada perangkat ini. Anda tetap bisa melatih panduan komposisi dengan gambar contoh atau mengunggah foto.'
        );
      } else {
        setErrorMessage(
          'Kamera tidak dapat dimulai saat ini. Pastikan tidak sedang dipakai aplikasi lain, lalu coba kembali atau gunakan unggah foto.'
        );
      }
    }
  };

  const handleToggleFacing = () => {
    const next = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(next);
    if (cameraState === 'active') {
      void startCamera(next);
    }
  };

  const handleSelectObjectGuide = (guideId: CameraObjectGuideId) => {
    setSelectedGuideId(guideId);
    const guide = CAMERA_OBJECT_GUIDES.find((g) => g.id === guideId);
    if (guide) {
      setOverlay(guide.recommendedOverlay);
      setAspectRatio(guide.recommendedRatio);
    }
  };

  const handleCapturePhoto = () => {
    setSaveFeedback('');
    const targetW = 1080;
    const targetH = Math.round(targetW / activeAspectObj.ratioNum);
    const captureCanvas = document.createElement('canvas');
    captureCanvas.width = targetW;
    captureCanvas.height = targetH;
    const ctx = captureCanvas.getContext('2d');
    if (!ctx) return;

    if (cameraState === 'active' && videoRef.current && videoRef.current.videoWidth > 0) {
      const video = videoRef.current;
      const vw = video.videoWidth;
      const vh = video.videoHeight;
      const videoRatio = vw / vh;
      const targetRatio = targetW / targetH;
      let sx = 0;
      let sy = 0;
      let sw = vw;
      let sh = vh;
      if (videoRatio > targetRatio) {
        sw = vh * targetRatio;
        sx = (vw - sw) / 2;
      } else {
        sh = vw / targetRatio;
        sy = (vh - sh) / 2;
      }
      ctx.drawImage(video, sx, sy, sw, sh, 0, 0, targetW, targetH);
      captureCanvas.toBlob(
        (blob) => {
          if (!blob) return;
          if (capturedPhotoUrl) URL.revokeObjectURL(capturedPhotoUrl);
          setCapturedBlob(blob);
          setCapturedPhotoUrl(URL.createObjectURL(blob));
        },
        'image/jpeg',
        0.92
      );
    }
  };

  const handleFileFallback = (file: File | undefined) => {
    if (!file) return;
    setSaveFeedback('');
    if (capturedPhotoUrl) URL.revokeObjectURL(capturedPhotoUrl);
    const url = URL.createObjectURL(file);
    setFallbackImageUrl(url);
    setIsUsingUploadedFallback(true);
    setCapturedPhotoUrl(url);
    setCapturedBlob(file);
  };

  const handleStartStopVideoRecord = async () => {
    setSaveFeedback('');
    if (isRecording) {
      if (recorderRef.current && recorderRef.current.state !== 'inactive') {
        recorderRef.current.stop();
      }
      if (recordTimerRef.current) {
        window.clearInterval(recordTimerRef.current);
        recordTimerRef.current = null;
      }
      setIsRecording(false);
      return;
    }

    if (cameraState !== 'active' || !streamRef.current) {
      setSaveFeedback('Aktifkan kamera terlebih dahulu untuk merekam video pendek.');
      return;
    }

    if (typeof MediaRecorder === 'undefined') {
      setSaveFeedback('Perekaman MediaRecorder API tidak didukung pada browser ini.');
      return;
    }

    try {
      recordedChunksRef.current = [];
      const recorder = new MediaRecorder(streamRef.current);
      recorderRef.current = recorder;
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) recordedChunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: recorder.mimeType || 'video/webm' });
        if (recordedVideoUrl) URL.revokeObjectURL(recordedVideoUrl);
        setRecordedVideoBlob(blob);
        setRecordedVideoUrl(URL.createObjectURL(blob));
      };
      recorder.start();
      setIsRecording(true);
      setRecordSeconds(0);
      recordTimerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => s + 1);
      }, 1000);
    } catch {
      setSaveFeedback('Gagal memulai perekaman video pada browser ini.');
    }
  };

  const handleSaveToGallery = async (mediaType: 'photo' | 'video') => {
    const blob = mediaType === 'photo' ? capturedBlob : recordedVideoBlob;
    if (!blob) return;

    const item: GalleryMediaItem = {
      id: `media-${Date.now()}`,
      type: mediaType,
      title: `${activeGuide.label} (${aspectRatio})`,
      caption: `Diambil dengan panduan ${activeGuide.label} · Overlay ${overlay}`,
      technique: `${activeGuide.label} · ${overlay} · ${aspectRatio}`,
      createdAt: new Date().toISOString(),
      mimeType: blob.type || (mediaType === 'photo' ? 'image/jpeg' : 'video/webm'),
      blob,
      sourceTaskId: initialPreset?.linkedTaskId,
    };

    try {
      await saveMediaItem(item);
      onMediaSaved(item);
      setSaveFeedback(
        mediaType === 'photo'
          ? 'Foto berhasil disimpan ke My Gallery (penyimpanan lokal perangkat).'
          : 'Video berhasil disimpan ke My Gallery (penyimpanan lokal perangkat).'
      );
    } catch {
      setSaveFeedback('Gagal menyimpan ke IndexedDB perangkat ini.');
    }
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              stopCameraStream();
              onBack();
            }}
            className="min-h-[44px] min-w-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#102030] flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#082B40] dark:text-white">
              Camera Assistant
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              Live viewfinder, garis bantu komposisi Canvas, rasio aspek &amp; panduan per objek
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {cameraState !== 'active' ? (
            <button
              type="button"
              onClick={() => void startCamera()}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#005AA9] hover:bg-[#004A8F] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              {cameraState === 'starting' ? 'Meminta Izin Kamera…' : 'Aktifkan Kamera'}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleToggleFacing}
                className="min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#102030] text-xs font-semibold text-[#082B40] dark:text-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FlipHorizontal className="w-4 h-4" aria-hidden="true" />
                {facingMode === 'environment' ? 'Kamera Belakang' : 'Kamera Depan'}
              </button>
              <button
                type="button"
                onClick={() => {
                  stopCameraStream();
                  setCameraState('idle');
                }}
                className="min-h-[44px] px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
              >
                Hentikan Kamera
              </button>
            </>
          )}
        </div>
      </div>

      {/* Main 2-Zone Studio Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Viewfinder + Controls */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-[#082B40] rounded-2xl p-4 sm:p-5 space-y-4">
            {/* Aspect Ratio & Overlay Quick Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl">
                {ASPECT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAspectRatio(opt.id)}
                    className={`min-h-[34px] px-2.5 py-1 rounded-lg font-mono font-semibold transition-colors cursor-pointer ${
                      aspectRatio === opt.id
                        ? 'bg-[#00B4D8] text-[#082B40]'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {opt.id}
                  </button>
                ))}
              </div>

              <span className="text-slate-300 inline-flex items-center gap-1.5">
                <Grid className="w-3.5 h-3.5 text-[#00B4D8]" aria-hidden="true" />
                {OVERLAY_OPTIONS.find((o) => o.id === overlay)?.label}
              </span>
            </div>

            {/* Live / Preview Stage */}
            <div className="flex justify-center">
              <div
                className="relative w-full max-w-[540px] bg-slate-950 rounded-xl overflow-hidden border border-white/15"
                style={{
                  aspectRatio: activeAspectObj.cssAspect,
                  maxHeight: aspectRatio === '9:16' ? '520px' : '420px',
                }}
              >
                {/* Live video element */}
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className={`w-full h-full object-cover ${cameraState === 'active' && !capturedPhotoUrl ? 'block' : 'hidden'}`}
                />

                {/* Preview captured photo or fallback photo */}
                {capturedPhotoUrl ? (
                  <img
                    src={capturedPhotoUrl}
                    alt="Pratinjau foto hasil pengambilan"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  cameraState !== 'active' && (
                    <div className="relative w-full h-full">
                      <img
                        src={fallbackImageUrl}
                        alt="Bingkai latihan panduan komposisi"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-55"
                      />
                      <div className="absolute inset-0 bg-[#082B40]/55 flex flex-col items-center justify-center p-5 text-center text-white">
                        {cameraState === 'error' ? (
                          <AlertCircle className="w-9 h-9 text-amber-400 mb-2" aria-hidden="true" />
                        ) : (
                          <Camera className="w-9 h-9 text-[#00B4D8] mb-2" aria-hidden="true" />
                        )}
                        <p className="text-sm font-semibold max-w-sm">
                          {cameraState === 'error'
                            ? 'Akses Kamera Tidak Tersedia'
                            : isUsingUploadedFallback
                              ? 'Foto Unggahan Aktif dengan Overlay Panduan'
                              : 'Kamera Belum Diaktifkan (Pratinjau Overlay Latihan)'}
                        </p>
                        <p className="text-xs text-slate-200 mt-1 max-w-sm leading-relaxed">
                          {cameraState === 'error'
                            ? errorMessage
                            : 'Kami selalu meminta izin Anda terlebih dahulu sebelum menyalakan kamera. Semua foto tersimpan secara lokal di perangkat Anda.'}
                        </p>
                      </div>
                    </div>
                  )
                )}

                {/* Canvas Overlay Layer (always active so composition guides work even in fallback mode!) */}
                <canvas
                  ref={overlayCanvasRef}
                  data-testid="camera-overlay-canvas"
                  className="pointer-events-none absolute inset-0 w-full h-full"
                />

                {isRecording && (
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-red-600 text-white text-xs font-mono font-semibold inline-flex items-center gap-1.5">
                    <CircleDot className="w-3.5 h-3.5" aria-hidden="true" />
                    REC {String(Math.floor(recordSeconds / 60)).padStart(2, '0')}:
                    {String(recordSeconds % 60).padStart(2, '0')}
                  </div>
                )}
              </div>
            </div>

            {/* Capture / Fallback Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              {cameraState === 'active' && !capturedPhotoUrl && (
                <>
                  <button
                    type="button"
                    onClick={handleCapturePhoto}
                    className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#00B4D8] hover:bg-[#009FC0] text-[#082B40] font-bold text-sm inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Camera className="w-4 h-4" aria-hidden="true" />
                    Ambil Foto
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleStartStopVideoRecord()}
                    className={`min-h-[46px] px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 cursor-pointer ${
                      isRecording
                        ? 'bg-red-600 hover:bg-red-700 text-white'
                        : 'bg-white/15 hover:bg-white/25 text-white'
                    }`}
                  >
                    {isRecording ? (
                      <>
                        <Square className="w-4 h-4" aria-hidden="true" />
                        Stop Rekam Video
                      </>
                    ) : (
                      <>
                        <Video className="w-4 h-4" aria-hidden="true" />
                        Rekam Video Pendek
                      </>
                    )}
                  </button>
                </>
              )}

              {capturedPhotoUrl && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      if (capturedPhotoUrl) URL.revokeObjectURL(capturedPhotoUrl);
                      setCapturedPhotoUrl(null);
                      setCapturedBlob(null);
                      setSaveFeedback('');
                    }}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Ambil Ulang (Retake)
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSaveToGallery('photo')}
                    className="min-h-[44px] px-5 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Save className="w-4 h-4" aria-hidden="true" />
                    Simpan ke Galeri Lokal
                  </button>
                </>
              )}

              {cameraState === 'error' && (
                <button
                  type="button"
                  onClick={() => void startCamera()}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#00B4D8] text-[#082B40] text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  Coba Kembali
                </button>
              )}

              {/* Upload Photo & Native Camera Fallback */}
              <label className="min-h-[44px] px-4 py-2 rounded-xl bg-white/12 hover:bg-white/20 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 cursor-pointer">
                <Upload className="w-4 h-4" aria-hidden="true" />
                Unggah Foto
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleFileFallback(e.target.files?.[0])}
                />
              </label>

              <label className="min-h-[44px] px-4 py-2 rounded-xl bg-white/12 hover:bg-white/20 text-white text-xs sm:text-sm font-medium inline-flex items-center gap-2 cursor-pointer">
                <Smartphone className="w-4 h-4" aria-hidden="true" />
                Kamera Bawaan HP
                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="sr-only"
                  onChange={(e) => handleFileFallback(e.target.files?.[0])}
                />
              </label>
            </div>

            {recordedVideoUrl && (
              <div className="p-3 rounded-xl bg-white/10 space-y-2">
                <p className="text-xs font-semibold text-white">Pratinjau Video Pendek Terekam</p>
                <video src={recordedVideoUrl} controls className="w-full max-h-56 rounded-lg bg-black" />
                <button
                  type="button"
                  onClick={() => void handleSaveToGallery('video')}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" aria-hidden="true" />
                  Simpan Video ke Galeri Lokal
                </button>
              </div>
            )}

            {saveFeedback && (
              <div className="p-3 rounded-xl bg-[#16A34A]/20 border border-[#16A34A]/40 text-emerald-100 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{saveFeedback}</span>
              </div>
            )}
          </div>

          {/* Overlay Selector Grid */}
          <div className="bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
            <h2 className="text-sm font-semibold text-[#082B40] dark:text-white flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-[#005AA9] dark:text-[#00B4D8]" aria-hidden="true" />
              Pilih Garis Bantu Komposisi (Canvas Overlay)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {OVERLAY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setOverlay(opt.id)}
                  className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    overlay === opt.id
                      ? 'bg-[#005AA9] border-[#005AA9] text-white'
                      : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#005AA9]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Transparent Hardware Notice */}
          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#005AA9] dark:text-[#00B4D8] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Transparansi Perangkat:</strong> Browser web tidak menyediakan kontrol langsung ISO, bukaan lensa (aperture), shutter speed, atau zoom optik pada sebagian besar smartphone. Gunakan fitur ini untuk melatih komposisi, rasio, framing, dan panduan objek; atur pencahayaan fisik atau gunakan Mode Pro di aplikasi kamera bawaan bila perangkat mendukungnya.
            </p>
          </div>
        </div>

        {/* Right: Object Guide Panel */}
        <div className="lg:col-span-5 bg-white dark:bg-[#102030] rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-5">
          <div>
            <h2 className="text-base font-bold text-[#082B40] dark:text-white">
              Panduan Berdasarkan Jenis Objek
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Pilih objek untuk otomatis menyarankan overlay, rasio, komposisi &amp; pencahayaan
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {CAMERA_OBJECT_GUIDES.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handleSelectObjectGuide(g.id)}
                className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedGuideId === g.id
                    ? 'bg-[#005AA9] border-[#005AA9] text-white'
                    : 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:border-[#005AA9]'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-sm">
            <div>
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Komposisi</p>
              <p className="text-slate-700 dark:text-slate-200 mt-0.5">{activeGuide.composition}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Sudut (Angle)</p>
              <p className="text-slate-700 dark:text-slate-200 mt-0.5">{activeGuide.angle}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Pencahayaan</p>
              <p className="text-slate-700 dark:text-slate-200 mt-0.5">{activeGuide.lighting}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Posisi Kamera</p>
              <p className="text-slate-700 dark:text-slate-200 mt-0.5">{activeGuide.cameraPosition}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#005AA9] dark:text-[#00B4D8]">Framing</p>
              <p className="text-slate-700 dark:text-slate-200 mt-0.5">{activeGuide.framing}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-red-50/70 dark:bg-red-950/30 border border-red-200/70 dark:border-red-900/50">
              <p className="text-xs font-semibold text-[#B91C1C] dark:text-red-300 mb-1.5">
                Kesalahan yang Perlu Dihindari
              </p>
              <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200 list-disc pl-4">
                {activeGuide.avoidMistakes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
