import type { StoryboardIllustrationId } from '../types';

export function GuideVisualDiagram({ type }: { type: string }) {
  switch (type) {
    case 'rule-of-thirds':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Ilustrasi Rule of Thirds">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          <rect x="0" y="138" width="360" height="72" fill="#0F4C81" opacity="0.6" />
          <circle cx="240" cy="70" r="24" fill="#F59E0B" />
          <path d="M210 155 Q240 105 270 155 Z" fill="#00B4D8" />
          <line x1="120" y1="0" x2="120" y2="210" stroke="#FFFFFF" strokeOpacity="0.45" strokeDasharray="4 4" />
          <line x1="240" y1="0" x2="240" y2="210" stroke="#FFFFFF" strokeOpacity="0.45" strokeDasharray="4 4" />
          <line x1="0" y1="70" x2="360" y2="70" stroke="#FFFFFF" strokeOpacity="0.45" strokeDasharray="4 4" />
          <line x1="0" y1="140" x2="360" y2="140" stroke="#FFFFFF" strokeOpacity="0.45" strokeDasharray="4 4" />
          {[
            [120, 70],
            [240, 70],
            [120, 140],
            [240, 140],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx === 1 ? 7 : 4.5} fill={idx === 1 ? '#00B4D8' : '#FFFFFF'} stroke="#082B40" strokeWidth="2" />
          ))}
          <text x="16" y="24" fill="#E2E8F0" fontSize="11" fontWeight="600">Rule of Thirds · 4 Titik Fokus</text>
        </svg>
      );

    case 'leading-lines':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Ilustrasi Leading Lines">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          <polygon points="30,210 165,86 195,86 330,210" fill="#005AA9" opacity="0.55" />
          <line x1="30" y1="210" x2="174" y2="86" stroke="#00B4D8" strokeWidth="3" />
          <line x1="330" y1="210" x2="186" y2="86" stroke="#00B4D8" strokeWidth="3" />
          <line x1="180" y1="210" x2="180" y2="104" stroke="#F8FAFC" strokeWidth="2" strokeDasharray="7 7" />
          <circle cx="180" cy="68" r="16" fill="#F59E0B" />
          <path d="M164 102 C164 88 196 88 196 102 Z" fill="#F8FAFC" />
          <text x="16" y="24" fill="#E2E8F0" fontSize="11" fontWeight="600">Leading Lines menuju Subjek</text>
        </svg>
      );

    case 'negative-space':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Ilustrasi Negative Space">
          <rect width="360" height="210" rx="12" fill="#E2E8F0" />
          <rect x="24" y="34" width="160" height="8" rx="4" fill="#94A3B8" opacity="0.55" />
          <rect x="24" y="50" width="110" height="8" rx="4" fill="#94A3B8" opacity="0.4" />
          <rect x="240" y="96" width="66" height="82" rx="12" fill="#005AA9" />
          <rect x="256" y="82" width="34" height="16" rx="4" fill="#082B40" />
          <text x="24" y="184" fill="#082B40" fontSize="11" fontWeight="600">Ruang Kosong Bersih · Fokus Kuat</text>
        </svg>
      );

    case 'exposure-triangle':
    case 'exposure-levels':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Diagram Segitiga Eksposur">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          <polygon points="180,34 72,172 288,172" fill="none" stroke="#00B4D8" strokeWidth="2.5" />
          <circle cx="180" cy="34" r="18" fill="#005AA9" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="72" cy="172" r="18" fill="#005AA9" stroke="#FFFFFF" strokeWidth="2" />
          <circle cx="288" cy="172" r="18" fill="#005AA9" stroke="#FFFFFF" strokeWidth="2" />
          <text x="180" y="38" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">ISO</text>
          <text x="72" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">f/</text>
          <text x="288" y="176" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="700">1/s</text>
          <text x="180" y="122" textAnchor="middle" fill="#F8FAFC" fontSize="12" fontWeight="700">EKSPOSUR</text>
          <text x="180" y="139" textAnchor="middle" fill="#94A3B8" fontSize="10">Cahaya · Gerak · Bokeh</text>
          <text x="72" y="201" textAnchor="middle" fill="#CBD5E1" fontSize="10">Aperture</text>
          <text x="288" y="201" textAnchor="middle" fill="#CBD5E1" fontSize="10">Shutter Speed</text>
        </svg>
      );

    case 'lighting-directions':
    case 'lighting-natural-golden':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Ilustrasi Arah Pencahayaan">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          <circle cx="64" cy="105" r="22" fill="#F59E0B" />
          <line x1="94" y1="88" x2="152" y2="96" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" />
          <line x1="94" y1="105" x2="152" y2="105" stroke="#F59E0B" strokeWidth="2.5" />
          <line x1="94" y1="122" x2="152" y2="114" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" />
          <circle cx="195" cy="105" r="36" fill="#005AA9" />
          <path d="M195 69 A36 36 0 0 1 195 141 Z" fill="#041824" opacity="0.65" />
          <ellipse cx="268" cy="136" rx="46" ry="12" fill="#041824" opacity="0.7" />
          <text x="64" y="148" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="600">Side Light</text>
          <text x="195" y="164" textAnchor="middle" fill="#E2E8F0" fontSize="10">Dimensi Terang & Gelap</text>
          <text x="268" y="164" textAnchor="middle" fill="#94A3B8" fontSize="10">Bayangan Lembut</text>
        </svg>
      );

    case 'camera-angles':
    case 'bird-frog-angle':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Ilustrasi Sudut Kamera">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          <circle cx="248" cy="84" r="18" fill="#00B4D8" />
          <rect x="232" y="106" width="32" height="58" rx="8" fill="#005AA9" />
          {/* High Angle */}
          <rect x="52" y="34" width="30" height="18" rx="4" fill="#F59E0B" />
          <line x1="84" y1="45" x2="228" y2="86" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4" />
          <text x="22" y="26" fill="#FDE68A" fontSize="10" fontWeight="600">High Angle / Bird Eye</text>
          {/* Eye Level */}
          <rect x="52" y="76" width="30" height="18" rx="4" fill="#FFFFFF" />
          <line x1="84" y1="85" x2="226" y2="85" stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="22" y="110" fill="#FFFFFF" fontSize="10" fontWeight="600">Eye Level</text>
          {/* Low Angle */}
          <rect x="52" y="148" width="30" height="18" rx="4" fill="#00B4D8" />
          <line x1="84" y1="154" x2="228" y2="96" stroke="#00B4D8" strokeWidth="2" strokeDasharray="4 4" />
          <text x="22" y="186" fill="#7DD3FC" fontSize="10" fontWeight="600">Low / Frog Eye View</text>
        </svg>
      );

    case 'shot-sizes-wide':
    case 'shot-sizes-close':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Diagram Ukuran Shot Size">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          <circle cx="135" cy="54" r="18" fill="#E2E8F0" />
          <path d="M108 118 C108 82 162 82 162 118 L156 184 L114 184 Z" fill="#005AA9" />
          <line x1="90" y1="74" x2="328" y2="74" stroke="#00B4D8" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="200" y="68" fill="#7DD3FC" fontSize="10" fontWeight="600">Close Up (CU) — Wajah & Emosi</text>
          <line x1="90" y1="106" x2="328" y2="106" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="200" y="100" fill="#FDE68A" fontSize="10" fontWeight="600">Medium Close Up (MCU) — Dada</text>
          <line x1="90" y1="142" x2="328" y2="142" stroke="#16A34A" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="200" y="136" fill="#86EFAC" fontSize="10" fontWeight="600">Medium Shot (MS) — Pinggang</text>
          <line x1="90" y1="184" x2="328" y2="184" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="200" y="178" fill="#FFFFFF" fontSize="10" fontWeight="600">Full Shot (FS) — Tubuh Utuh</text>
        </svg>
      );

    case 'video-framing':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Diagram Headroom dan Nose Room">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          <rect x="20" y="20" width="320" height="170" rx="8" fill="#0F2E46" stroke="#00B4D8" strokeWidth="1.5" />
          {/* Headroom bracket */}
          <line x1="120" y1="22" x2="120" y2="56" stroke="#F59E0B" strokeWidth="2" />
          <text x="128" y="42" fill="#FDE68A" fontSize="10" fontWeight="600">Headroom (10–15%)</text>
          {/* Subject looking right */}
          <circle cx="120" cy="84" r="24" fill="#E2E8F0" />
          <polygon points="142,80 154,84 142,88" fill="#E2E8F0" />
          <path d="M88 188 C88 122 152 122 152 188 Z" fill="#005AA9" />
          {/* Nose room arrow */}
          <line x1="164" y1="84" x2="316" y2="84" stroke="#00B4D8" strokeWidth="2.5" strokeDasharray="5 5" />
          <polygon points="316,78 328,84 316,90" fill="#00B4D8" />
          <text x="236" y="106" textAnchor="middle" fill="#7DD3FC" fontSize="11" fontWeight="600">Nose Room / Lead Room</text>
        </svg>
      );

    case 'camera-movement-basic':
    case 'camera-movement-dynamic':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Diagram Gerakan Kamera">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          <circle cx="180" cy="80" r="18" fill="#F59E0B" />
          <text x="180" y="84" textAnchor="middle" fill="#082B40" fontSize="9" fontWeight="700">SUBJEK</text>
          {/* Arc path */}
          <path d="M84 136 Q180 184 276 136" fill="none" stroke="#00B4D8" strokeWidth="2.5" strokeDasharray="5 4" />
          <polygon points="274,130 286,134 278,144" fill="#00B4D8" />
          <rect x="164" y="148" width="32" height="20" rx="4" fill="#FFFFFF" />
          <text x="180" y="196" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontWeight="600">Pan · Tilt · Push In · Pull Out · Arc</text>
        </svg>
      );

    case 'video-workflow':
    case 'visual-storytelling':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Alur Kerja Produksi Video">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          {[
            { x: 24, title: type === 'visual-storytelling' ? '1. Hook' : '1. Pre-Prod', sub: type === 'visual-storytelling' ? '0–3 Detik' : 'Ide & Shot List', color: '#005AA9' },
            { x: 134, title: type === 'visual-storytelling' ? '2. Isi Utama' : '2. Production', sub: type === 'visual-storytelling' ? '4–23 Detik' : 'Rekam & Audio', color: '#00B4D8' },
            { x: 244, title: type === 'visual-storytelling' ? '3. Closing' : '3. Post-Prod', sub: type === 'visual-storytelling' ? '24–30 + CTA' : 'Edit & Export', color: '#16A34A' },
          ].map((box, i) => (
            <g key={i}>
              <rect x={box.x} y="64" width="92" height="78" rx="12" fill={box.color} />
              <text x={box.x + 46} y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">{box.title}</text>
              <text x={box.x + 46} y="118" textAnchor="middle" fill="#F1F5F9" fontSize="9.5">{box.sub}</text>
            </g>
          ))}
          <text x="180" y="34" textAnchor="middle" fill="#E2E8F0" fontSize="12" fontWeight="600">
            {type === 'visual-storytelling' ? 'Struktur Storytelling 30 Detik' : '3 Tahap Produksi Video'}
          </text>
        </svg>
      );

    case 'audio-recording':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Ilustrasi Rekaman Audio Jernih">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          <rect x="62" y="64" width="24" height="52" rx="12" fill="#00B4D8" />
          <path d="M52 96 A22 22 0 0 0 96 96" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="74" y1="118" x2="74" y2="142" stroke="#FFFFFF" strokeWidth="2.5" />
          {[122, 138, 154, 170, 186, 202, 218, 234, 250, 266, 282, 298].map((x, idx) => {
            const h = [18, 34, 52, 26, 62, 44, 24, 56, 36, 48, 22, 14][idx];
            return <rect key={x} x={x} y={100 - h / 2} width="8" height={h} rx="4" fill={idx % 2 === 0 ? '#00B4D8' : '#38BDF8'} />;
          })}
          <text x="180" y="182" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontWeight="600">Dekatkan Mic (&lt; 80 cm) · Minim Bising · Tes 5 Detik</text>
        </svg>
      );

    case 'video-editing':
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Ilustrasi Timeline Editing Video">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          <rect x="24" y="48" width="90" height="32" rx="6" fill="#005AA9" />
          <rect x="120" y="48" width="110" height="32" rx="6" fill="#00B4D8" />
          <rect x="236" y="48" width="100" height="32" rx="6" fill="#0284C7" />
          <rect x="24" y="92" width="145" height="22" rx="5" fill="#F59E0B" />
          <rect x="178" y="92" width="158" height="22" rx="5" fill="#F59E0B" opacity="0.8" />
          <rect x="24" y="126" width="312" height="22" rx="5" fill="#16A34A" opacity="0.85" />
          <line x1="156" y1="30" x2="156" y2="162" stroke="#EF4444" strokeWidth="2.5" />
          <text x="32" y="68" fill="#FFFFFF" fontSize="10" fontWeight="600">Klip 1 (Wide)</text>
          <text x="128" y="68" fill="#082B40" fontSize="10" fontWeight="700">Klip 2 (Medium)</text>
          <text x="244" y="68" fill="#FFFFFF" fontSize="10" fontWeight="600">Klip 3 (Close)</text>
          <text x="32" y="107" fill="#082B40" fontSize="9.5" fontWeight="700">Teks & Subtitle</text>
          <text x="32" y="141" fill="#FFFFFF" fontSize="9.5" fontWeight="600">Audio Narasi + Musik Latar 15%</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 360 210" className="w-full h-full" role="img" aria-label="Ilustrasi Panduan Kamera Smartphone">
          <rect width="360" height="210" rx="12" fill="#082B40" />
          <rect x="108" y="34" width="144" height="142" rx="18" fill="#0F2E46" stroke="#00B4D8" strokeWidth="2" />
          <circle cx="180" cy="105" r="34" fill="#005AA9" stroke="#FFFFFF" strokeWidth="2.5" />
          <circle cx="180" cy="105" r="16" fill="#00B4D8" />
          <text x="180" y="194" textAnchor="middle" fill="#CBD5E1" fontSize="10.5" fontWeight="600">Smartphone Lens · Focus · Exposure</text>
        </svg>
      );
  }
}

export function BeforeAfterComparisonSvg({
  compareId,
  beforeLabel,
  afterLabel,
}: {
  compareId: string;
  beforeLabel: string;
  afterLabel: string;
}) {
  const isDark = compareId === 'compare-dark';
  const isBright = compareId === 'compare-bright';
  const isBlur = compareId === 'compare-blur' || compareId === 'compare-shaky';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-900">
        <svg viewBox="0 0 240 130" className="w-full h-32" role="img" aria-label={`Sebelum: ${beforeLabel}`}>
          <rect
            width="240"
            height="130"
            fill={isDark ? '#0B1320' : isBright ? '#F8FAFC' : '#334155'}
          />
          <g opacity={isDark ? 0.25 : isBright ? 0.35 : 0.75}>
            <circle cx={isBlur ? 116 : 120} cy="52" r="22" fill={isBright ? '#E2E8F0' : '#94A3B8'} />
            {isBlur && <circle cx="126" cy="54" r="22" fill="#94A3B8" opacity="0.45" />}
            <rect x="86" y="78" width="68" height="44" rx="12" fill={isBright ? '#CBD5E1' : '#64748B'} />
            {compareId === 'compare-bg' && (
              <>
                <line x1="120" y1="0" x2="120" y2="130" stroke="#EF4444" strokeWidth="6" opacity="0.6" />
                <rect x="18" y="24" width="38" height="86" fill="#EF4444" opacity="0.35" />
              </>
            )}
          </g>
          <rect x="10" y="10" width="68" height="20" rx="4" fill="#EF4444" />
          <text x="44" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">SEBELUM</text>
        </svg>
        <p className="px-3 py-2 text-xs text-slate-200 bg-slate-900/95">{beforeLabel}</p>
      </div>

      <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[#082B40]">
        <svg viewBox="0 0 240 130" className="w-full h-32" role="img" aria-label={`Sesudah: ${afterLabel}`}>
          <rect width="240" height="130" fill="#0B3857" />
          <line x1="80" y1="0" x2="80" y2="130" stroke="#FFFFFF" strokeOpacity="0.22" strokeDasharray="3 3" />
          <line x1="160" y1="0" x2="160" y2="130" stroke="#FFFFFF" strokeOpacity="0.22" strokeDasharray="3 3" />
          <circle cx="160" cy="48" r="21" fill="#FDE68A" />
          <rect x="130" y="74" width="60" height="48" rx="12" fill="#00B4D8" />
          <rect x="10" y="10" width="68" height="20" rx="4" fill="#16A34A" />
          <text x="44" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">SESUDAH</text>
        </svg>
        <p className="px-3 py-2 text-xs text-slate-100 bg-[#082B40]">{afterLabel}</p>
      </div>
    </div>
  );
}

export function StoryboardIllustrationSvg({ id }: { id: StoryboardIllustrationId }) {
  const palette: Record<StoryboardIllustrationId, { bg: string; accent: string; label: string }> = {
    'venue-wide': { bg: '#082B40', accent: '#00B4D8', label: 'Wide · Lokasi' },
    'speaker-medium': { bg: '#0C3B5E', accent: '#38BDF8', label: 'Medium · Aktivitas' },
    'hands-detail': { bg: '#102A43', accent: '#F59E0B', label: 'Close Up · Detail' },
    'product-hero': { bg: '#133A5C', accent: '#00B4D8', label: 'Produk UMKM' },
    'food-table': { bg: '#1B3B4B', accent: '#F59E0B', label: 'Kuliner 45°' },
    'interview-ots': { bg: '#0E2A47', accent: '#16A34A', label: 'Wawancara / MCU' },
    'group-closing': { bg: '#004A8F', accent: '#FDE68A', label: 'Kelompok & Penutup' },
    'mobile-tutorial': { bg: '#092538', accent: '#00B4D8', label: 'Tutorial Smartphone' },
  };
  const cfg = palette[id] || palette['venue-wide'];

  return (
    <svg viewBox="0 0 280 158" className="w-full h-full" role="img" aria-label={cfg.label}>
      <rect width="280" height="158" fill={cfg.bg} />
      {id === 'venue-wide' && (
        <>
          <rect x="24" y="26" width="232" height="58" rx="6" fill="#005AA9" opacity="0.65" />
          <rect x="52" y="42" width="176" height="24" rx="4" fill="#FFFFFF" opacity="0.85" />
          {[48, 92, 136, 180, 224].map((x) => (
            <g key={x}>
              <circle cx={x} cy="108" r="10" fill={cfg.accent} />
              <rect x={x - 14} y="122" width="28" height="24" rx="6" fill="#38BDF8" opacity="0.6" />
            </g>
          ))}
        </>
      )}
      {id === 'speaker-medium' && (
        <>
          <circle cx="140" cy="54" r="22" fill="#FDE68A" />
          <path d="M98 158 C98 92 182 92 182 158 Z" fill="#005AA9" />
          <rect x="196" y="46" width="54" height="72" rx="6" fill="#FFFFFF" opacity="0.2" />
        </>
      )}
      {id === 'hands-detail' && (
        <>
          <rect x="74" y="34" width="132" height="92" rx="10" fill="#F8FAFC" />
          <line x1="94" y1="60" x2="186" y2="60" stroke="#94A3B8" strokeWidth="4" />
          <line x1="94" y1="80" x2="174" y2="80" stroke="#94A3B8" strokeWidth="4" />
          <line x1="94" y1="100" x2="150" y2="100" stroke="#005AA9" strokeWidth="4" />
          <circle cx="206" cy="112" r="22" fill={cfg.accent} />
        </>
      )}
      {id === 'product-hero' && (
        <>
          <rect x="0" y="114" width="280" height="44" fill="#1E4E75" />
          <rect x="108" y="42" width="64" height="82" rx="10" fill="#FFFFFF" />
          <rect x="122" y="28" width="36" height="16" rx="4" fill={cfg.accent} />
          <rect x="118" y="66" width="44" height="30" rx="4" fill="#005AA9" />
        </>
      )}
      {id === 'food-table' && (
        <>
          <ellipse cx="140" cy="94" rx="74" ry="38" fill="#F8FAFC" />
          <polygon points="140,42 106,104 174,104" fill="#F59E0B" />
          <circle cx="102" cy="96" r="12" fill="#16A34A" />
          <circle cx="180" cy="96" r="12" fill="#EF4444" />
        </>
      )}
      {id === 'interview-ots' && (
        <>
          <circle cx="52" cy="118" r="38" fill="#041824" />
          <circle cx="176" cy="58" r="22" fill="#FDE68A" />
          <path d="M138 158 C138 98 214 98 214 158 Z" fill={cfg.accent} />
        </>
      )}
      {id === 'group-closing' && (
        <>
          {[72, 118, 162, 208].map((x, idx) => (
            <g key={x}>
              <circle cx={x} cy={idx % 2 === 0 ? 66 : 74} r="15" fill="#FDE68A" />
              <rect x={x - 18} y={idx % 2 === 0 ? 86 : 94} width="36" height="58" rx="8" fill={idx % 2 === 0 ? '#00B4D8' : '#38BDF8'} />
            </g>
          ))}
        </>
      )}
      {id === 'mobile-tutorial' && (
        <>
          <rect x="108" y="18" width="64" height="122" rx="10" fill="#F8FAFC" stroke={cfg.accent} strokeWidth="3" />
          <rect x="118" y="34" width="44" height="72" rx="4" fill="#005AA9" />
          <circle cx="140" cy="122" r="6" fill="#082B40" />
        </>
      )}
      <text x="12" y="148" fill="#E2E8F0" fontSize="10" fontWeight="600">{cfg.label}</text>
    </svg>
  );
}

export function RubricRadarChart({
  items,
}: {
  items: { label: string; rating: number }[];
}) {
  const size = 280;
  const cx = size / 2;
  const cy = size / 2;
  const maxR = 92;
  const count = items.length;

  const getPoint = (index: number, valueRatio: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * valueRatio,
      y: cy + Math.sin(angle) * maxR * valueRatio,
    };
  };

  const dataPoints = items
    .map((item, idx) => {
      const pt = getPoint(idx, Math.max(0.1, item.rating / 5));
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="w-full max-w-[280px] mx-auto"
      role="img"
      aria-label="Grafik Radar Evaluasi Mandiri"
    >
      {[0.2, 0.4, 0.6, 0.8, 1].map((level) => {
        const ring = items
          .map((_, idx) => {
            const pt = getPoint(idx, level);
            return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
          })
          .join(' ');
        return (
          <polygon
            key={level}
            points={ring}
            fill="none"
            stroke="currentColor"
            className="text-slate-300 dark:text-slate-700"
            strokeWidth="1"
          />
        );
      })}

      {items.map((item, idx) => {
        const outer = getPoint(idx, 1);
        const labelPt = getPoint(idx, 1.24);
        const shortLabel = item.label.length > 14 ? `${item.label.slice(0, 13)}…` : item.label;
        return (
          <g key={item.label}>
            <line
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-700"
              strokeWidth="1"
            />
            <text
              x={labelPt.x}
              y={labelPt.y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-slate-600 dark:fill-slate-300 text-[9.5px] font-medium"
            >
              {shortLabel}
            </text>
          </g>
        );
      })}

      <polygon
        points={dataPoints}
        fill="#005AA9"
        fillOpacity="0.28"
        stroke="#00B4D8"
        strokeWidth="2.5"
      />
      {items.map((item, idx) => {
        const pt = getPoint(idx, Math.max(0.1, item.rating / 5));
        return <circle key={item.label} cx={pt.x} cy={pt.y} r="4.5" fill="#005AA9" stroke="#FFFFFF" strokeWidth="1.5" />;
      })}
    </svg>
  );
}
