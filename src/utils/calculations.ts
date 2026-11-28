import type {
  AppPersistedState,
  AssessmentMode,
  ContentIdeaInput,
  GeneratedContentIdea,
  QuizQuestion,
  RubricCriterion,
  ShotItem,
  StoryboardFrame,
  StoryboardIllustrationId,
} from '../types';

export interface ExposureMetrics {
  evDelta: number;
  brightnessCss: number;
  noiseOpacity: number;
  motionBlurPx: number;
  backgroundBlurPx: number;
  status: 'Underexposure' | 'Balanced Exposure' | 'Overexposure';
  statusLabelId: string;
  advice: string;
}

/**
 * Educational exposure simulation based on photographic stop math relative to a neutral baseline:
 * Baseline: ISO 200, Shutter 1/125s, Aperture f/4.0 -> EV delta = 0
 */
export function calculateExposureMetrics(
  iso: number,
  shutterDenominator: number,
  aperture: number
): ExposureMetrics {
  const safeIso = Math.max(50, Math.min(12800, iso));
  const safeShutter = Math.max(1, Math.min(4000, shutterDenominator));
  const safeAperture = Math.max(1.4, Math.min(22, aperture));

  const isoStops = Math.log2(safeIso / 200);
  const shutterStops = Math.log2(125 / safeShutter);
  const apertureStops = Math.log2((4.0 * 4.0) / (safeAperture * safeAperture));

  const evDelta = Number((isoStops + shutterStops + apertureStops).toFixed(2));
  const brightnessCss = Number(Math.max(0.22, Math.min(2.3, Math.pow(2, evDelta * 0.42))).toFixed(2));

  // Noise rises progressively above ISO 400
  const noiseOpacity =
    safeIso <= 400
      ? 0
      : Number(Math.min(0.68, ((Math.log2(safeIso) - Math.log2(400)) / 4) * 0.65).toFixed(2));

  // Motion blur rises when shutter is slower than 1/60s
  const motionBlurPx =
    safeShutter >= 125
      ? 0
      : Number(Math.min(7, (Math.log2(125 / safeShutter) / 6) * 6.5).toFixed(2));

  // Background blur (shallow DOF) is higher at wide apertures (small f-numbers)
  const backgroundBlurPx = Number(
    Math.max(0, Math.min(9, ((11 - safeAperture) / 9.2) * 7.5)).toFixed(2)
  );

  let status: ExposureMetrics['status'] = 'Balanced Exposure';
  let statusLabelId = 'Pencahayaan Seimbang';
  let advice = 'Eksposur seimbang. Detail area terang dan bayangan tetap terjaga dengan baik.';

  if (evDelta < -0.9) {
    status = 'Underexposure';
    statusLabelId = 'Terlalu Gelap (Underexposure)';
    advice =
      'Cahaya kurang masuk ke sensor. Coba perlambat shutter speed, buka aperture lebih lebar (angka f/ lebih kecil), atau naikkan ISO secukupnya.';
  } else if (evDelta > 0.9) {
    status = 'Overexposure';
    statusLabelId = 'Terlalu Terang (Overexposure)';
    advice =
      'Cahaya berlebih sehingga detail area terang bisa hilang. Coba turunkan ISO, percepat shutter speed, atau perkecil aperture (angka f/ lebih besar).';
  }

  return {
    evDelta,
    brightnessCss,
    noiseOpacity,
    motionBlurPx,
    backgroundBlurPx,
    status,
    statusLabelId,
    advice,
  };
}

export type CompositionGridMode = 'rule-of-thirds' | 'center' | 'symmetry' | 'golden-ratio';

export interface CompositionEvaluation {
  quality: 'Sangat Baik' | 'Cukup Baik' | 'Perlu Penyesuaian';
  score: number;
  feedback: string;
}

export function evaluateComposition(
  xPercent: number,
  yPercent: number,
  gridMode: CompositionGridMode
): CompositionEvaluation {
  const x = Math.max(0, Math.min(100, xPercent));
  const y = Math.max(0, Math.min(100, yPercent));

  if (gridMode === 'rule-of-thirds') {
    const powerPoints = [
      { x: 33.33, y: 33.33 },
      { x: 66.67, y: 33.33 },
      { x: 33.33, y: 66.67 },
      { x: 66.67, y: 66.67 },
    ];
    const minDist = Math.min(
      ...powerPoints.map((pt) => Math.hypot(x - pt.x, y - pt.y))
    );
    if (minDist <= 8) {
      return {
        quality: 'Sangat Baik',
        score: 96,
        feedback:
          'Tepat di titik potong (power point) Rule of Thirds! Mata penonton langsung tertuju ke subjek secara alami.',
      };
    }
    if (minDist <= 16) {
      return {
        quality: 'Cukup Baik',
        score: 78,
        feedback:
          'Sudah mendekati garis sepertiga. Geser sedikit mendekati salah satu dari 4 titik persimpangan garis untuk daya tarik optimal.',
      };
    }
    return {
      quality: 'Perlu Penyesuaian',
      score: 52,
      feedback:
        'Subjek masih jauh dari titik potong sepertiga. Coba geser subjek ke area 1/3 kiri atau kanan bingkai.',
    };
  }

  if (gridMode === 'center') {
    const dist = Math.hypot(x - 50, y - 50);
    if (dist <= 8) {
      return {
        quality: 'Sangat Baik',
        score: 95,
        feedback:
          'Subjek berada presisi di tengah bingkai. Sangat kuat untuk potret formal, produk tunggal, atau arsitektur simetris.',
      };
    }
    if (dist <= 18) {
      return {
        quality: 'Cukup Baik',
        score: 76,
        feedback:
          'Hampir di tengah. Posisikan sedikit lebih mendekati titik pusat silang agar kesan stabilnya maksimal.',
      };
    }
    return {
      quality: 'Perlu Penyesuaian',
      score: 48,
      feedback:
        'Untuk Center Composition, letakkan subjek tepat di persimpangan tengah bingkai agar terlihat seimbang dan tegas.',
    };
  }

  if (gridMode === 'symmetry') {
    const axisDist = Math.min(Math.abs(x - 50), Math.abs(y - 50));
    if (axisDist <= 6) {
      return {
        quality: 'Sangat Baik',
        score: 94,
        feedback:
          'Sejajar dengan sumbu simetri! Pastikan sisi kiri-kanan atau atas-bawah punya bobot visual yang seimbang.',
      };
    }
    if (axisDist <= 14) {
      return {
        quality: 'Cukup Baik',
        score: 74,
        feedback:
          'Mendekati sumbu simetri. Luruskan objek tepat ke garis sumbu vertikal atau horizontal tengah.',
      };
    }
    return {
      quality: 'Perlu Penyesuaian',
      score: 50,
      feedback:
        'Posisi masih asimetris. Letakkan subjek utama sejajar garis tengah vertikal (50%) atau horizontal (50%).',
    };
  }

  // Golden ratio focal points (~38.2% and ~61.8%)
  const phiPoints = [
    { x: 38.2, y: 38.2 },
    { x: 61.8, y: 38.2 },
    { x: 38.2, y: 61.8 },
    { x: 61.8, y: 61.8 },
  ];
  const minPhiDist = Math.min(...phiPoints.map((pt) => Math.hypot(x - pt.x, y - pt.y)));
  if (minPhiDist <= 8) {
    return {
      quality: 'Sangat Baik',
      score: 96,
      feedback:
        'Tepat pada titik fokus Golden Ratio (Phi Grid 1:1.618). Hasil terasa harmonis dan sinematik.',
    };
  }
  if (minPhiDist <= 16) {
    return {
      quality: 'Cukup Baik',
      score: 79,
      feedback:
        'Mendekati titik harmonis Golden Ratio. Geser sedikit menuju pusat spiral atau garis 38% / 62%.',
    };
  }
  return {
    quality: 'Perlu Penyesuaian',
    score: 55,
    feedback:
      'Geser subjek menuju titik fokus bagian dalam (sekitar 38% atau 62% bingkai) untuk keseimbangan proporsi emas.',
  };
}

export const PHOTO_RUBRIC: RubricCriterion[] = [
  {
    id: 'komposisi',
    label: 'Komposisi',
    weight: 25,
    description: 'Penempatan subjek, keseimbangan ruang, kebersihan latar, dan penerapan Rule of Thirds/Leading Lines.',
    practiceTarget: 'simulator',
    practiceAdvice: 'Latih penempatan subjek pada Composition Simulator dan aktifkan Grid saat memotret.',
  },
  {
    id: 'pencahayaan',
    label: 'Pencahayaan',
    weight: 20,
    description: 'Kecerahan seimbang (tidak terlalu gelap/terang), arah cahaya mendukung dimensi objek.',
    practiceTarget: 'simulator',
    practiceAdvice: 'Pelajari arah cahaya di Lighting Simulator dan manfaatkan cahaya jendela alami.',
  },
  {
    id: 'ketajaman',
    label: 'Ketajaman & Fokus',
    weight: 20,
    description: 'Subjek utama tajam, tidak goyang/blur, fokus terkunci pada titik utama.',
    practiceTarget: 'quick-tips',
    practiceAdvice: 'Ketuk layar untuk kunci fokus dan tahan napas atau sandarkan siku saat memotret.',
  },
  {
    id: 'angle',
    label: 'Kreativitas Angle',
    weight: 15,
    description: 'Pemilihan sudut kamera (Eye/Low/High/Detail) yang memperkuat karakter objek.',
    practiceTarget: 'photography-guide',
    practiceAdvice: 'Eksplorasi bab Camera Angle di Photography Guide dan coba minimal 3 sudut berbeda.',
  },
  {
    id: 'storytelling',
    label: 'Visual Storytelling',
    weight: 15,
    description: 'Foto mampu menyampaikan cerita, emosi, suasana kegiatan, atau nilai produk.',
    practiceTarget: 'photography-guide',
    practiceAdvice: 'Latih kepekaan momen human interest dan interaksi nyata di sekitar lokasi kegiatan.',
  },
  {
    id: 'kelengkapan',
    label: 'Kelengkapan Tugas',
    weight: 5,
    description: 'Memenuhi instruksi tema, format, dan ketentuan tugas praktik yang diminta.',
    practiceTarget: 'practice',
    practiceAdvice: 'Periksa kembali daftar kriteria keberhasilan pada halaman Practice Challenge.',
  },
];

export const VIDEO_RUBRIC: RubricCriterion[] = [
  {
    id: 'komposisi_framing',
    label: 'Komposisi & Framing',
    weight: 20,
    description: 'Headroom, nose room, keselarasan horison, dan kerapian bingkai vertikal 9:16.',
    practiceTarget: 'videography-guide',
    practiceAdvice: 'Ulangi materi Framing (Headroom & Nose Room) di Videography Guide.',
  },
  {
    id: 'pencahayaan_fokus',
    label: 'Pencahayaan & Fokus',
    weight: 20,
    description: 'Eksposur stabil sepanjang klip, wajah/subjek jelas, fokus tidak berpindah-pindah liar.',
    practiceTarget: 'camera-assistant',
    practiceAdvice: 'Kunci fokus & eksposur (AE/AF Lock) sebelum menekan tombol rekam.',
  },
  {
    id: 'variasi_shot',
    label: 'Variasi Angle & Shot',
    weight: 15,
    description: 'Menggabungkan minimal 3 variasi shot (Wide, Medium, Close Up) agar tidak monoton.',
    practiceTarget: 'shot-list',
    practiceAdvice: 'Susun variasi shot sejak awal menggunakan Shot List Generator.',
  },
  {
    id: 'kreativitas_cerita',
    label: 'Kreativitas & Storytelling',
    weight: 20,
    description: 'Alur jelas dari Hook/Opening, Main Content, hingga Closing & CTA yang kuat.',
    practiceTarget: 'storyboard',
    practiceAdvice: 'Rancang alur cerita 30 detik secara visual di Storyboard Maker.',
  },
  {
    id: 'stabilisasi_audio',
    label: 'Stabilisasi & Audio',
    weight: 15,
    description: 'Gerakan kamera halus tidak goyang berlebihan; suara narasi/wawancara jernih.',
    practiceTarget: 'quick-tips',
    practiceAdvice: 'Pegang HP dengan dua tangan rapat ke tubuh dan rekam audio di tempat minim bising.',
  },
  {
    id: 'editing_kelengkapan',
    label: 'Editing & Kelengkapan',
    weight: 10,
    description: 'Potongan klip rapi, durasi 30–45 detik, teks terbaca, memenuhi seluruh checklist.',
    practiceTarget: 'practice',
    practiceAdvice: 'Pastikan seluruh item checklist pengumpulan di Practice Challenge telah terpenuhi.',
  },
];

export interface RubricCalculationResult {
  finalScore: number;
  category: 'Excellent' | 'Very Good' | 'Good' | 'Developing' | 'Needs Improvement';
  categoryLabelId: string;
  strengths: string[];
  improvements: string[];
  recommendedPractices: { label: string; target: RubricCriterion['practiceTarget'] }[];
  breakdown: { id: string; label: string; rating: number; weight: number; weightedScore: number }[];
}

export function calculateRubricResult(
  mode: AssessmentMode,
  ratings: Record<string, number>
): RubricCalculationResult {
  const criteria = mode === 'photo' ? PHOTO_RUBRIC : VIDEO_RUBRIC;
  let total = 0;

  const breakdown = criteria.map((criterion) => {
    const raw = ratings[criterion.id] ?? 3;
    const clampedRating = Math.max(1, Math.min(5, Math.round(raw)));
    const weightedScore = (clampedRating / 5) * criterion.weight;
    total += weightedScore;
    return {
      id: criterion.id,
      label: criterion.label,
      rating: clampedRating,
      weight: criterion.weight,
      weightedScore: Number(weightedScore.toFixed(2)),
    };
  });

  const finalScore = Number(total.toFixed(1));

  let category: RubricCalculationResult['category'] = 'Needs Improvement';
  let categoryLabelId = 'Perlu Banyak Latihan';
  if (finalScore >= 90) {
    category = 'Excellent';
    categoryLabelId = 'Sangat Memuaskan';
  } else if (finalScore >= 80) {
    category = 'Very Good';
    categoryLabelId = 'Sangat Baik';
  } else if (finalScore >= 70) {
    category = 'Good';
    categoryLabelId = 'Baik';
  } else if (finalScore >= 60) {
    category = 'Developing';
    categoryLabelId = 'Berkembang';
  }

  const strengths = breakdown
    .filter((b) => b.rating >= 4)
    .map((b) => `${b.label} (${b.rating}/5) sudah sangat baik dan konsisten.`);

  if (strengths.length === 0) {
    const best = [...breakdown].sort((a, b) => b.rating - a.rating)[0];
    if (best) {
      strengths.push(`${best.label} (${best.rating}/5) menjadi modal awal yang bisa terus dikembangkan.`);
    }
  }

  const weakCriteria = criteria.filter((c) => (ratings[c.id] ?? 3) <= 3);
  const improvements =
    weakCriteria.length > 0
      ? weakCriteria.map((c) => `${c.label}: ${c.practiceAdvice}`)
      : ['Pertahankan kualitas karya dan coba tantangan sudut pengambilan gambar yang lebih variatif.'];

  const seenTargets = new Set<string>();
  const recommendedPractices: { label: string; target: RubricCriterion['practiceTarget'] }[] = [];
  for (const c of weakCriteria) {
    const key = `${c.practiceTarget}-${c.label}`;
    if (!seenTargets.has(key)) {
      seenTargets.add(key);
      recommendedPractices.push({
        label: `Latih ${c.label}`,
        target: c.practiceTarget,
      });
    }
  }
  if (recommendedPractices.length === 0) {
    recommendedPractices.push({ label: 'Coba Tantangan Praktik Berikutnya', target: 'practice' });
  }

  return {
    finalScore,
    category,
    categoryLabelId,
    strengths,
    improvements,
    recommendedPractices,
    breakdown,
  };
}

export function calculateTotalDuration(shots: Pick<ShotItem, 'durationSec'>[]): number {
  return shots.reduce((sum, item) => sum + Math.max(0, Number(item.durationSec) || 0), 0);
}

export function exportShotListToCsv(title: string, shots: ShotItem[]): string {
  const escapeCell = (val: string | number | boolean) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const headers = [
    'Judul Proyek',
    'No Scene',
    'No Shot',
    'Subjek',
    'Deskripsi Adegan',
    'Shot Size',
    'Camera Angle',
    'Camera Movement',
    'Audio',
    'Durasi (detik)',
    'Status',
  ];

  const rows = shots.map((s) =>
    [
      title,
      s.sceneNumber,
      s.shotNumber,
      s.subject,
      s.description,
      s.shotSize,
      s.cameraAngle,
      s.cameraMovement,
      s.audio,
      s.durationSec,
      s.completed ? 'Selesai' : 'Belum',
    ]
      .map(escapeCell)
      .join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}

const HOOK_TEMPLATES = [
  (theme: string, category: string) =>
    `Tahukah Anda? Momen paling berkesan di ${category.toLowerCase()} "${theme}" ternyata terjadi dalam 3 detik pertama ini!`,
  (theme: string, category: string) =>
    `Jangan langsung geser! Lihat bagaimana semangat ${category.toLowerCase()} tentang "${theme}" membawa dampak nyata hari ini.`,
  (theme: string, category: string) =>
    `Dari persiapan hingga hasil akhir — inilah cerita singkat di balik "${theme}" dalam ${category.toLowerCase()}!`,
];

const VISUAL_CONCEPT_TEMPLATES = [
  (style: string, platform: string) =>
    `Gaya visual ${style.toLowerCase()} dengan transisi cepat, pencahayaan alami yang bersih, dan teks judul besar ramah layar ${platform}.`,
  (style: string, platform: string) =>
    `Pendekatan dokumenter humanis bergaya ${style.toLowerCase()}: kombinasikan wide shot suasana, medium shot interaksi, dan close up detail emosional untuk ${platform}.`,
  (style: string, platform: string) =>
    `Visual ritmis bergaya ${style.toLowerCase()} dengan pembukaan kuat 3 detik, framing vertikal/adaptif ${platform}, serta warna hangat dan natural.`,
];

export function generateContentIdea(
  input: ContentIdeaInput,
  variantIndex = 0
): GeneratedContentIdea {
  const cleanTheme = input.theme.trim() || `${input.category} Kreatif`;
  const cleanAudience = input.audience.trim() || 'Masyarakat umum & anggota komunitas';
  const idx = Math.abs(variantIndex) % HOOK_TEMPLATES.length;

  const titleVariants = [
    `${cleanTheme}: Cerita Singkat Penuh Makna (${input.category})`,
    `Di Balik Layar ${cleanTheme} untuk ${cleanAudience}`,
    `3 Momen Terbaik ${cleanTheme} — ${input.category} Hari Ini`,
  ];

  const hashtagBase = cleanTheme
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => `#${w}`);

  const categoryTag = `#${input.category.replace(/\s+/g, '')}`;

  return {
    id: `idea-${Date.now()}-${idx}`,
    createdAt: new Date().toISOString(),
    input: { ...input, theme: cleanTheme, audience: cleanAudience },
    title: titleVariants[idx],
    visualConcept: VISUAL_CONCEPT_TEMPLATES[idx](input.style, input.platform),
    hook: HOOK_TEMPLATES[idx](cleanTheme, input.category),
    photoIdeas: [
      `Foto Establishing (Wide Shot): Suasana keseluruhan lokasi ${cleanTheme} dengan cahaya alami.`,
      `Foto Human Interest (Medium Shot): Ekspresi antusias atau interaksi hangat ${cleanAudience}.`,
      `Foto Detail (Close Up): Objek kunci, tangan berkarya, atau produk utama terkait ${cleanTheme}.`,
    ],
    videoIdeas: [
      `Opening 3 detik: Klip aksi paling menarik dari ${cleanTheme} disertai teks hook di tengah atas.`,
      `Isi Utama (${input.duration}): Rangkaian 3–4 klip pendek (Wide -> Medium -> Close Up) + 1 kutipan singkat peserta/pemilik.`,
      `Penutup: Senyum kebersamaan atau tampilan hasil akhir dengan ajakan aksi (${input.goal}).`,
    ],
    shotRecommendations: [
      'Wide Shot · Eye Level · Static (3 detik) — Pengenalan lokasi & suasana',
      'Medium Shot · Eye Level · Panning lambat (5 detik) — Aktivitas utama subjek',
      'Close Up · High Angle 45° · Push In lembut (4 detik) — Detail tekstur / aktivitas tangan',
      'Medium Close Up · Eye Level · Static (6 detik) — Kutipan singkat / ekspresi wajah',
      'Full / Group Shot · Eye Level · Pull Out (4 detik) — Penutup & ajakan aksi',
    ],
    narration: `Hari ini kita hadir dalam ${input.category.toLowerCase()} bertema "${cleanTheme}". Bersama ${cleanAudience}, setiap langkah kecil dirancang untuk ${input.goal.toLowerCase()}. Saksikan keseruannya dari awal hingga akhir!`,
    caption: `${cleanTheme} bersama ${cleanAudience}!\n\nMomen ${input.category.toLowerCase()} ini menjadi pengingat bahwa karya terbaik lahir dari kebersamaan dan konsistensi. Bagaimana pendapat sahabat tentang kegiatan hari ini? Tulis di kolom komentar ya!`,
    cta:
      input.goal === 'Promosi'
        ? 'Klik link di bio atau kirim pesan sekarang untuk info dan pemesanan!'
        : input.goal === 'Edukasi'
          ? 'Simpan postingan ini agar mudah dipraktikkan ulang dan bagikan ke rekan komunitas!'
          : 'Bagikan ke sahabat lainnya dan ikuti kegiatan kami berikutnya!',
    hashtags: Array.from(
      new Set([
        categoryTag,
        ...hashtagBase,
        '#FotoVideoAssistant',
        '#KontenKreatif',
        '#SmartphonePhotography',
        '#BelajarKonten',
      ])
    ),
    plan5W1H: {
      what: `Konten ${input.category} bertema "${cleanTheme}" berdurasi ${input.duration}.`,
      who: `Ditujukan untuk ${cleanAudience} dengan pendekatan gaya ${input.style}.`,
      when: `Diproduksi saat momen puncak kegiatan dan dipublikasikan di jam aktif audiens ${input.platform}.`,
      where: `Berlokasi di area utama kegiatan dengan pencahayaan alami/bersih dan tayang di ${input.platform}.`,
      why: `Untuk mencapai tujuan utama: ${input.goal}.`,
      how: `Menggunakan smartphone dengan rasio sesuai ${input.platform}, variasi minimal 3 shot size, audio jernih, dan alur Hook-Isi-Closing.`,
    },
  };
}

export function generateDefaultShotList(params: {
  title: string;
  theme: string;
  location: string;
  durationSec: number;
  sceneCount: number;
}): ShotItem[] {
  const count = Math.max(3, Math.min(10, Math.round(params.sceneCount || 5)));
  const totalSec = Math.max(15, params.durationSec || 30);
  const baseDur = Math.max(3, Math.round(totalSec / count));
  const loc = params.location.trim() || 'Lokasi kegiatan';
  const theme = params.theme.trim() || params.title || 'Kegiatan utama';

  const blueprint: Omit<ShotItem, 'id' | 'sceneNumber' | 'shotNumber' | 'durationSec' | 'completed'>[] = [
    {
      subject: loc,
      description: `Suasana pembuka di ${loc} untuk memperkenalkan konteks ${theme}`,
      shotSize: 'Wide Shot',
      cameraAngle: 'Eye Level',
      cameraMovement: 'Static Shot',
      audio: 'Ambient suasana + musik pembuka',
    },
    {
      subject: 'Peserta / Subjek utama',
      description: `Peserta mengikuti aktivitas ${theme} dengan antusias`,
      shotSize: 'Medium Shot',
      cameraAngle: 'Eye Level',
      cameraMovement: 'Panning',
      audio: 'Voice over pembuka / ambient lembut',
    },
    {
      subject: 'Detail aktivitas tangan / objek',
      description: `Tangan peserta mencatat atau mengerjakan detail inti ${theme}`,
      shotSize: 'Close Up',
      cameraAngle: 'High Angle',
      cameraMovement: 'Static Shot',
      audio: 'Suara alami aktivitas + musik latar',
    },
    {
      subject: 'Narasumber / Peserta',
      description: `Ekspresi tersenyum atau kutipan singkat pengalaman selama ${theme}`,
      shotSize: 'Medium Close Up',
      cameraAngle: 'Eye Level',
      cameraMovement: 'Push In',
      audio: 'Suara narasumber jelas (mic dekat)',
    },
    {
      subject: 'Momen interaksi kelompok',
      description: `Diskusi hangat atau hasil karya yang ditunjukkan bersama`,
      shotSize: 'Full Shot',
      cameraAngle: 'Eye Level',
      cameraMovement: 'Tracking',
      audio: 'Voice over inti pesan',
    },
    {
      subject: 'Kebersamaan & Penutup',
      description: `Lambaian tangan, senyum bersama, atau tampilan akhir dengan teks CTA`,
      shotSize: 'Wide Shot',
      cameraAngle: 'Low Angle',
      cameraMovement: 'Pull Out',
      audio: 'Musik penutup + Call to Action',
    },
  ];

  const items: ShotItem[] = [];
  for (let i = 0; i < count; i++) {
    const template = blueprint[i % blueprint.length];
    items.push({
      id: `shot-${Date.now()}-${i + 1}`,
      sceneNumber: i + 1,
      shotNumber: i + 1,
      subject: template.subject,
      description: template.description,
      shotSize: template.shotSize,
      cameraAngle: template.cameraAngle,
      cameraMovement: template.cameraMovement,
      audio: template.audio,
      durationSec: i === 0 ? Math.min(4, baseDur) : baseDur,
      completed: false,
    });
  }
  return items;
}

export function mapShotSizeToIllustration(shotSize: string, subject: string): StoryboardIllustrationId {
  const lowerSub = subject.toLowerCase();
  const lowerSize = shotSize.toLowerCase();
  if (lowerSub.includes('produk') || lowerSub.includes('umkm')) return 'product-hero';
  if (lowerSub.includes('makan') || lowerSub.includes('kuliner')) return 'food-table';
  if (lowerSub.includes('tangan') || lowerSub.includes('detail') || lowerSize.includes('close up')) {
    return 'hands-detail';
  }
  if (lowerSub.includes('wawancara') || lowerSub.includes('testimoni') || lowerSize.includes('over')) {
    return 'interview-ots';
  }
  if (lowerSub.includes('penutup') || lowerSub.includes('kelompok') || lowerSub.includes('bersama')) {
    return 'group-closing';
  }
  if (lowerSize.includes('wide') || lowerSize.includes('long')) return 'venue-wide';
  return 'speaker-medium';
}

export function convertShotsToStoryboardFrames(shots: ShotItem[]): StoryboardFrame[] {
  return shots.map((shot, idx) => ({
    id: `sb-frame-${Date.now()}-${idx + 1}`,
    sceneNumber: idx + 1,
    illustrationId: mapShotSizeToIllustration(shot.shotSize, shot.subject),
    visualDescription: `${shot.subject}: ${shot.description}`,
    shotSize: shot.shotSize,
    cameraAngle: shot.cameraAngle,
    cameraMovement: shot.cameraMovement,
    narration: `Narasi adegan ${idx + 1} — jelaskan momen ${shot.subject.toLowerCase()}.`,
    audio: shot.audio,
    durationSec: shot.durationSec,
  }));
}

export interface AppProgressSummary {
  learningPercent: number;
  completedLessonsCount: number;
  totalLessonsCount: number;
  practicePercent: number;
  completedPracticeCount: number;
  totalPracticeCount: number;
  photoTasksDone: number;
  videoChecksDone: number;
}

export function calculateAppProgress(
  state: Pick<AppPersistedState, 'completedLessons' | 'practicePhotoStatus' | 'practiceVideoChecklist'>,
  totalPhotoLessons: number,
  totalVideoLessons: number,
  totalPhotoTasks = 5,
  totalVideoChecklist = 6
): AppProgressSummary {
  const totalLessonsCount = Math.max(1, totalPhotoLessons + totalVideoLessons);
  const uniqueCompleted = new Set(state.completedLessons).size;
  const completedLessonsCount = Math.min(totalLessonsCount, uniqueCompleted);
  const learningPercent = Math.round((completedLessonsCount / totalLessonsCount) * 100);

  const photoTasksDone = Object.values(state.practicePhotoStatus).filter((t) => t?.completed).length;
  const videoChecksDone = Object.values(state.practiceVideoChecklist).filter(Boolean).length;
  const totalPracticeCount = Math.max(1, totalPhotoTasks + totalVideoChecklist);
  const completedPracticeCount = Math.min(totalPracticeCount, photoTasksDone + videoChecksDone);
  const practicePercent = Math.round((completedPracticeCount / totalPracticeCount) * 100);

  return {
    learningPercent,
    completedLessonsCount,
    totalLessonsCount,
    practicePercent,
    completedPracticeCount,
    totalPracticeCount,
    photoTasksDone,
    videoChecksDone,
  };
}

export function shuffleQuestions<T>(items: T[], randomFn: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(randomFn() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function scoreQuizAttempt(
  questions: Pick<QuizQuestion, 'id' | 'correctIndex' | 'category'>[],
  answers: Record<string, number>
): {
  total: number;
  correct: number;
  score: number;
  photoCorrect: number;
  photoTotal: number;
  videoCorrect: number;
  videoTotal: number;
} {
  let correct = 0;
  let photoCorrect = 0;
  let photoTotal = 0;
  let videoCorrect = 0;
  let videoTotal = 0;

  for (const q of questions) {
    const isCorrect = answers[q.id] === q.correctIndex;
    if (isCorrect) correct += 1;
    if (q.category === 'Fotografi') {
      photoTotal += 1;
      if (isCorrect) photoCorrect += 1;
    } else {
      videoTotal += 1;
      if (isCorrect) videoCorrect += 1;
    }
  }

  const total = questions.length;
  const score = total > 0 ? Math.round((correct / total) * 100) : 0;

  return { total, correct, score, photoCorrect, photoTotal, videoCorrect, videoTotal };
}
