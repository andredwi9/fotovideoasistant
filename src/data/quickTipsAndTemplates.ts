import type { PracticePhotoTask, QuickTipItem, StoryboardFrame } from '../types';

export const QUICK_TIPS_ITEMS: QuickTipItem[] = [
  {
    id: 'tip-gelap',
    problem: 'Foto terlalu gelap',
    category: 'Foto',
    causes: [
      'Sumber cahaya kurang atau subjek membelakangi jendela/matahari (backlight kuat).',
      'Kamera mengukur eksposur pada area terang di latar belakang bukan pada subjek.',
    ],
    solutions: [
      'Pindahkan subjek mendekati jendela atau hadapkan wajah/produk ke arah datangnya cahaya alami.',
      'Ketuk area subjek di layar lalu geser ikon matahari (EV) sedikit ke atas.',
    ],
    recommendedSettings: ['HDR: Aktif', 'EV Compensation: +0.5 hingga +1.0', 'Night Mode: Aktif bila redup'],
    beforeLabel: 'Subjek gelap membelakangi cahaya',
    afterLabel: 'Subjek menghadap cahaya jendela + EV seimbang',
    visualCompareId: 'compare-dark',
    fixSteps: [
      'Arahkan subjek menghadap sumber cahaya atau menyamping 45°.',
      'Ketuk wajah/produk di layar agar metering fokus ke subjek.',
      'Geser ikon matahari perlahan ke atas sampai detail terlihat jelas tanpa langit pecah.',
    ],
    relatedModule: 'photography-guide',
    relatedLessonTitle: 'C. Exposure Triangle & D. Lighting',
  },
  {
    id: 'tip-terang',
    problem: 'Foto terlalu terang',
    category: 'Foto',
    causes: [
      'Cahaya matahari siang terlalu terik langsung mengenai objek.',
      'Exposure compensation terlalu tinggi atau kamera fokus di bagian bayangan gelap.',
    ],
    solutions: [
      'Pindah ke area teduh terbuka (open shade) atau lembutkan cahaya jendela dengan tirai tipis.',
      'Ketuk area paling terang lalu geser ikon matahari (EV) ke bawah.',
    ],
    recommendedSettings: ['HDR: Aktif', 'EV Compensation: -0.5 hingga -1.0', 'Flash: Mati'],
    beforeLabel: 'Area putih pecah (overexposed)',
    afterLabel: 'Detail terang terjaga dengan EV -0.7 & HDR',
    visualCompareId: 'compare-bright',
    fixSteps: [
      'Aktifkan fitur HDR otomatis di kamera HP.',
      'Ketuk subjek lalu turunkan slider kecerahan hingga tekstur area terang kembali tampak.',
      'Cari lokasi teduh bila memotret di luar ruangan pukul 11.00–14.00.',
    ],
    relatedModule: 'photography-guide',
    relatedLessonTitle: 'C. Exposure Triangle — Overexposure',
  },
  {
    id: 'tip-blur',
    problem: 'Foto blur',
    category: 'Foto',
    causes: [
      'Tangan goyang saat menekan tombol shutter, terutama di dalam ruangan agak redup.',
      'Subjek bergerak cepat sementara shutter speed otomatis melambat.',
    ],
    solutions: [
      'Pegang HP dengan dua tangan, rapatkan siku ke dada, dan tahan napas 1 detik saat memotret.',
      'Tambahkan cahaya agar kamera otomatis memakai shutter speed lebih cepat.',
    ],
    recommendedSettings: ['Lensa Utama 1× (bukan zoom digital)', 'Pencahayaan cukup', 'Timer 3 detik bila perlu'],
    beforeLabel: 'Tangan satu goyang saat shutter',
    afterLabel: 'Dua tangan stabil & cahaya cukup -> tajam',
    visualCompareId: 'compare-blur',
    fixSteps: [
      'Bersihkan lensa terlebih dahulu (lensa berminyak sering dikira blur).',
      'Pegang HP dengan kedua tangan atau sandarkan ke meja/dinding.',
      'Tekan tombol shutter perlahan lalu diam 1 detik sebelum menurunkan HP.',
    ],
    relatedModule: 'photography-guide',
    relatedLessonTitle: 'A. Dasar Fotografi & C. Exposure Triangle',
  },
  {
    id: 'tip-tidak-fokus',
    problem: 'Foto tidak fokus',
    category: 'Foto',
    causes: [
      'Jarak lensa terlalu dekat dengan objek sehingga melewati batas jarak fokus minimum lensa.',
      'Kamera salah mengunci fokus ke latar belakang karena layar tidak diketuk.',
    ],
    solutions: [
      'Mundurkan HP sekitar 15–25 cm dari objek (atau gunakan mode Macro jika tersedia).',
      'Ketuk tepat pada mata subjek atau label produk hingga kotak fokus muncul.',
    ],
    recommendedSettings: ['Tap-to-Focus pada subjek utama', 'AE/AF Lock bila objek diam', 'Jarak minimal 15–20 cm'],
    beforeLabel: 'Fokus meleset ke latar belakang',
    afterLabel: 'Tap-to-Focus terkunci tajam pada subjek',
    visualCompareId: 'compare-focus',
    fixSteps: [
      'Pastikan jarak kamera tidak terlalu menempel ke benda.',
      'Ketuk objek utama di layar dan tunggu lingkaran/kotak fokus terkunci.',
      'Tahan sebentar lalu tekan tombol shutter.',
    ],
    relatedModule: 'photography-guide',
    relatedLessonTitle: 'B. Smartphone Camera — Focus',
  },
  {
    id: 'tip-kurang-menarik',
    problem: 'Foto kurang menarik',
    category: 'Foto',
    causes: [
      'Subjek diletakkan datar begitu saja dari sudut berdiri biasa tanpa pertimbangan komposisi.',
      'Tidak ada cerita, lapisan kedalaman, atau permainan arah cahaya.',
    ],
    solutions: [
      'Terapkan Rule of Thirds, ubah sudut kamera (jongkok / 45°), dan cari garis pengarah (Leading Lines).',
      'Masukkan elemen depan (foreground) atau interaksi manusia agar foto lebih hidup.',
    ],
    recommendedSettings: ['Grid 3×3: Aktif', 'Eksplorasi minimal 3 angle berbeda'],
    beforeLabel: 'Sudut berdiri datar tanpa komposisi',
    afterLabel: 'Rule of Thirds + sudut dinamis + cahaya samping',
    visualCompareId: 'compare-boring',
    fixSteps: [
      'Aktifkan Grid 3×3 dan geser subjek ke salah satu titik potong sepertiga.',
      'Turunkan atau naikkan posisi HP untuk mencari perspektif yang lebih segar.',
      'Periksa 4 sudut bingkai apakah ada elemen pengganggu yang bisa dihindari.',
    ],
    relatedModule: 'photography-guide',
    relatedLessonTitle: 'E. Composition & F. Camera Angle',
  },
  {
    id: 'tip-bg-berantakan',
    problem: 'Background berantakan',
    category: 'Foto',
    causes: [
      'Ada tumpukan barang, kabel, tempat sampah, atau orang lalu-lalang tepat di belakang subjek.',
      'Tidak mengecek tepi bingkai layar sebelum memotret.',
    ],
    solutions: [
      'Geser posisi berdiri 1–2 langkah ke kiri/kanan agar latar berganti dinding polos atau ruang terbuka.',
      'Rapikan area sekitar objek, atau gunakan Portrait Mode (blur halus) agar perhatian tetap ke subjek.',
    ],
    recommendedSettings: ['Portrait Mode (blur moderat)', 'Jarak subjek-latar minimal 1.5 meter'],
    beforeLabel: 'Latar penuh barang & tiang di belakang kepala',
    afterLabel: 'Geser sudut 2 langkah -> latar bersih rapi',
    visualCompareId: 'compare-bg',
    fixSteps: [
      'Pindai latar belakang tepat di belakang kepala/produk sebelum menekan shutter.',
      'Singkirkan gelas, kabel, atau plastik yang tidak berhubungan dengan cerita.',
      'Berpindah sudut sedikit agar latar belakang bersih dan kontras dengan subjek.',
    ],
    relatedModule: 'photography-guide',
    relatedLessonTitle: 'E. Composition — Negative Space & Framing',
  },
  {
    id: 'tip-produk',
    problem: 'Foto produk kurang bagus',
    category: 'Foto',
    causes: [
      'Menggunakan flash langsung, alas berantakan, atau pencahayaan lampu ruangan kekuningan.',
      'Kemasan difoto dari sudut terlalu tinggi sehingga tampak kecil dan kurang meyakinkan.',
    ],
    solutions: [
      'Tata produk di dekat jendela dengan alas bersih (kayu/kain polos/karton) dan pantulkan cahaya memakai kertas putih.',
      'Potret sejajar mata produk (Eye Level) atau 45° dengan margin rapi.',
    ],
    recommendedSettings: ['Rasio 1:1 atau 4:3', 'Flash: Mati', 'Cahaya jendela menyamping + reflektor putih'],
    beforeLabel: 'Flash silau & meja ramai',
    afterLabel: 'Cahaya jendela lembut, alas bersih & Eye Level',
    visualCompareId: 'compare-product',
    fixSteps: [
      'Matikan flash dan lampu ruangan kuning, gunakan cahaya alami dekat jendela.',
      'Letakkan kertas putih di sisi berlawanan jendela untuk melunakkan bayangan.',
      'Pastikan label produk menghadap kamera dan terbaca tajam.',
    ],
    relatedModule: 'photography-guide',
    relatedLessonTitle: 'G. Photography Applications — Product Photography',
  },
  {
    id: 'tip-video-goyang',
    problem: 'Video goyang',
    category: 'Video',
    causes: [
      'Merekam dengan satu tangan, berjalan tegak menghentak, atau memakai zoom digital saat bergerak.',
      'Fitur Video Stabilization belum diaktifkan.',
    ],
    solutions: [
      'Aktifkan Video Stabilization di pengaturan kamera, pegang dua tangan dengan siku menempel ke tubuh.',
      'Gunakan lensa 1× (tanpa zoom), dan terapkan langkah halus lutut sedikit ditekuk (ninja walk) atau gunakan tripod mini.',
    ],
    recommendedSettings: ['1080p · 30 fps', 'Stabilization: Aktif', 'Lensa 1× / 0.5× (tanpa zoom)'],
    beforeLabel: 'Satu tangan goyang & memakai zoom',
    afterLabel: 'Dua tangan rapat ke badan + Stabilization aktif',
    visualCompareId: 'compare-shaky',
    fixSteps: [
      'Nyalakan Video Stabilization pada pengaturan kamera video.',
      'Gunakan dua tangan dan sandarkan siku ke rusuk atau gunakan tripod/sandaran meja.',
      'Gerakkan tubuh dari pinggang perlahan, hindari mengayun pergelangan tangan.',
    ],
    relatedModule: 'videography-guide',
    relatedLessonTitle: 'B. Camera Settings & E. Camera Movement',
  },
  {
    id: 'tip-audio',
    problem: 'Audio kurang jelas',
    category: 'Video',
    causes: [
      'Jarak HP terlalu jauh dari mulut narasumber atau lubang mikrofon tertutup jari.',
      'Kebisingan kipas angin, jalan raya, atau gema ruangan kosong.',
    ],
    solutions: [
      'Dekatkan HP (50–80 cm) atau pakai clip-on mic eksternal, matikan kipas/sumber bising, dan tes audio 5 detik.',
      'Alternatif: rekam voice over di ruangan tenang setelah selesai mengambil klip visual.',
    ],
    recommendedSettings: ['Jarak mic < 80 cm / External Clip-on', 'Mode Jangan Ganggu aktif', 'Tes audio 5 detik'],
    beforeLabel: 'Rekam dari jauh di ruang berisik & bergema',
    afterLabel: 'Mic dekat, ruangan tenang, hasil suara jernih',
    visualCompareId: 'compare-audio',
    fixSteps: [
      'Periksa posisi jari agar tidak menutupi lubang mikrofon HP.',
      'Pindah ke sudut ruangan lebih tenang atau gunakan clip-on mic jika tersedia.',
      'Rekam 5 detik tes suara dan dengarkan ulang sebelum pengambilan gambar inti.',
    ],
    relatedModule: 'videography-guide',
    relatedLessonTitle: 'G. Audio Recording',
  },
  {
    id: 'tip-warna',
    problem: 'Warna kurang natural',
    category: 'Foto',
    causes: [
      'Campuran dua warna lampu berbeda (misal cahaya jendela putih kebiruan + lampu kuning ruangan).',
      'Filter aplikasi terlalu pekat sehingga warna kulit dan makanan tampak aneh.',
    ],
    solutions: [
      'Gunakan satu sumber cahaya dominan saja (matikan lampu kuning jika sudah ada cahaya jendela).',
      'Gunakan koreksi warna ringan (kecerahan, kontras, sedikit kehangatan) agar warna tetap jujur dan segar.',
    ],
    recommendedSettings: ['White Balance otomatis pada 1 sumber cahaya', 'Hindari filter ekstrem'],
    beforeLabel: 'Cahaya kuning & biru tercampur belang',
    afterLabel: 'Satu sumber cahaya alami -> warna kulit & produk akurat',
    visualCompareId: 'compare-color',
    fixSteps: [
      'Samakan sumber cahaya di lokasi (pilih cahaya jendela saja atau lampu putih saja).',
      'Ketuk area netral/subjek agar Auto White Balance menyesuaikan dengan benar.',
      'Saat editing, cukup atur sedikit exposure dan kontras tanpa filter berlebihan.',
    ],
    relatedModule: 'photography-guide',
    relatedLessonTitle: 'D. Lighting & H. Basic Editing',
  },
  {
    id: 'tip-angle',
    problem: 'Bingung menentukan angle',
    category: 'Foto',
    causes: [
      'Belum menentukan kesan apa yang ingin disampaikan (akrab, megah, rapi, atau detail).',
    ],
    solutions: [
      'Gunakan rumus cepat: Orang = Eye Level, Makanan/Kerajinan = 45° atau Flat Lay 90°, Gedung/Suasana = Low/Wide.',
      'Gunakan fitur "Saya Ingin Memotret Apa?" di halaman Beranda untuk rekomendasi instan.',
    ],
    recommendedSettings: ['Mulai dari Eye Level -> coba 45° -> coba Detail Close Up'],
    beforeLabel: 'Hanya 1 sudut monoton',
    afterLabel: '3 sudut sesuai karakter objek',
    visualCompareId: 'compare-angle',
    fixSteps: [
      'Tentukan subjek utama: manusia, produk, makanan, atau acara.',
      'Ambil 1 foto aman di Eye Level terlebih dahulu.',
      'Ambil 1 foto variasi sudut (lebih tinggi 45° atau lebih rendah) lalu pilih yang paling bercerita.',
    ],
    relatedModule: 'photography-guide',
    relatedLessonTitle: 'F. Camera Angle',
  },
  {
    id: 'tip-ide-konten',
    problem: 'Bingung membuat konten',
    category: 'Konten',
    causes: [
      'Mencoba langsung syuting tanpa menentukan tema, audiens, tujuan, dan alur 30 detik.',
    ],
    solutions: [
      'Gunakan rumus 5W+1H dan struktur 3 bagian: Hook (3 dtk) -> Isi (20 dtk) -> Closing & CTA (7 dtk).',
      'Pakai Content Idea Generator lalu kirim otomatis ke Shot List dan Storyboard.',
    ],
    recommendedSettings: ['Durasi pemula ideal: 30 detik', 'Minimal 5 klip variasi shot'],
    beforeLabel: 'Bingung mulai dari mana saat acara berlangsung',
    afterLabel: 'Punya ide 5W+1H, Shot List & Storyboard siap pakai',
    visualCompareId: 'compare-idea',
    fixSteps: [
      'Buka modul Content Idea Generator dan pilih kategori kegiatan Anda.',
      'Klik Generate untuk mendapatkan Hook, ide foto, ide video, narasi, dan caption.',
      'Lanjutkan klik "Buat Shot List" agar tinggal mencentang saat syuting.',
    ],
    relatedModule: 'content-idea',
    relatedLessonTitle: 'Content Idea Generator & Visual Storytelling',
  },
];

export interface StoryboardTemplate {
  id: string;
  name: string;
  category: string;
  frames: Omit<StoryboardFrame, 'id'>[];
}

export const STORYBOARD_TEMPLATES: StoryboardTemplate[] = [
  {
    id: 'tpl-dokumentasi',
    name: 'Video Dokumentasi Kegiatan',
    category: 'Organisasi',
    frames: [
      { sceneNumber: 1, illustrationId: 'venue-wide', visualDescription: 'Opening: Spanduk & suasana aula kegiatan PAC Fatayat NU Waru', shotSize: 'Wide Shot', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: 'Semangat belajar bersama hari ini di pelatihan fotografi & videografi!', audio: 'Musik ceria + ambient', durationSec: 4 },
      { sceneNumber: 2, illustrationId: 'speaker-medium', visualDescription: 'Pemateri menjelaskan teknik komposisi dan peserta menyimak antusias', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Panning', narration: 'Peserta mengenal teknik komposisi, cahaya alami, hingga storytelling.', audio: 'Voice over + musik lembut', durationSec: 6 },
      { sceneNumber: 3, illustrationId: 'hands-detail', visualDescription: 'Tangan peserta memotret objek praktik dengan smartphone', shotSize: 'Close Up', cameraAngle: 'High Angle', cameraMovement: 'Push In', narration: 'Langsung praktik membuat karya menggunakan kamera smartphone.', audio: 'Suara aktivitas + musik', durationSec: 6 },
      { sceneNumber: 4, illustrationId: 'interview-ots', visualDescription: 'Satu peserta menyampaikan kesan positif setelah mencoba praktik', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: 'Ternyata dengan HP saja kita bisa bikin konten kegiatan yang rapi!', audio: 'Suara asli peserta', durationSec: 8 },
      { sceneNumber: 5, illustrationId: 'group-closing', visualDescription: 'Foto & lambaian tangan seluruh kelompok + teks penutup', shotSize: 'Full Shot', cameraAngle: 'Eye Level', cameraMovement: 'Pull Out', narration: 'Learn, Capture, Create — sampai jumpa di kegiatan berikutnya!', audio: 'Musik penutup + CTA', durationSec: 6 },
    ],
  },
  {
    id: 'tpl-promosi',
    name: 'Video Promosi Produk',
    category: 'UMKM',
    frames: [
      { sceneNumber: 1, illustrationId: 'product-hero', visualDescription: 'Hook: Tampilan dekat produk UMKM diterpa cahaya jendela hangat', shotSize: 'Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Push In', narration: 'Cari produk lokal berkualitas dengan detail buatan tangan?', audio: 'Musik segar + hook', durationSec: 4 },
      { sceneNumber: 2, illustrationId: 'hands-detail', visualDescription: 'Tangan membuka kemasan atau memperlihatkan tekstur bahan', shotSize: 'Extreme Close Up', cameraAngle: 'High Angle', cameraMovement: 'Static Shot', narration: 'Dibuat teliti dari bahan pilihan yang aman dan tahan lama.', audio: 'Suara kemasan + VO', durationSec: 6 },
      { sceneNumber: 3, illustrationId: 'product-hero', visualDescription: 'Gerakan kamera melingkar menampilkan seluruh varian produk', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Arc', narration: 'Tersedia berbagai pilihan motif dan ukuran sesuai kebutuhan Anda.', audio: 'VO keunggulan produk', durationSec: 7 },
      { sceneNumber: 4, illustrationId: 'speaker-medium', visualDescription: 'Pengguna tersenyum memperlihatkan produk saat dipakai', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: 'Nyaman dipakai harian sekaligus mendukung pelaku UMKM sekitar.', audio: 'VO / testimoni singkat', durationSec: 7 },
      { sceneNumber: 5, illustrationId: 'product-hero', visualDescription: 'Produk tertata rapi + teks promo & kontak pemesanan', shotSize: 'Wide Shot', cameraAngle: 'High Angle', cameraMovement: 'Pull Out', narration: 'Pesan sekarang lewat tautan di bio atau WhatsApp kami!', audio: 'Musik penutup + CTA', durationSec: 6 },
    ],
  },
  {
    id: 'tpl-profil',
    name: 'Video Profil Organisasi',
    category: 'Organisasi',
    frames: [
      { sceneNumber: 1, illustrationId: 'venue-wide', visualDescription: 'Tampilan luas sekretariat / lokasi kegiatan komunitas', shotSize: 'Extreme Long Shot', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: 'Mengenal lebih dekat semangat kolaborasi komunitas perempuan kami.', audio: 'Musik inspiratif', durationSec: 6 },
      { sceneNumber: 2, illustrationId: 'speaker-medium', visualDescription: 'Rangkaian kegiatan pendidikan, sosial, dan pemberdayaan UMKM', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Panning', narration: 'Aktif menyelenggarakan pelatihan keterampilan, kajian, dan bakti sosial.', audio: 'Voice over profil', durationSec: 10 },
      { sceneNumber: 3, illustrationId: 'interview-ots', visualDescription: 'Ketua menyampaikan visi & nilai kebersamaan organisasi', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: 'Kami percaya perempuan berdaya membawa manfaat luas bagi masyarakat.', audio: 'Suara asli narasumber', durationSec: 12 },
      { sceneNumber: 4, illustrationId: 'group-closing', visualDescription: 'Seluruh pengurus & anggota tersenyum bersama + info kontak', shotSize: 'Full Shot', cameraAngle: 'Eye Level', cameraMovement: 'Pull Out', narration: 'Mari bertumbuh dan berkarya bersama kami!', audio: 'Musik penutup', durationSec: 7 },
    ],
  },
  {
    id: 'tpl-tutorial',
    name: 'Video Tutorial',
    category: 'Edukasi',
    frames: [
      { sceneNumber: 1, illustrationId: 'mobile-tutorial', visualDescription: 'Hook: Tunjukkan hasil akhir foto/karya yang memukau terlebih dahulu', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: 'Mau hasil foto produk rapi cuma pakai HP? Ikuti 3 langkah ini!', audio: 'Suara jelas + hook', durationSec: 5 },
      { sceneNumber: 2, illustrationId: 'hands-detail', visualDescription: 'Langkah 1: Letakkan objek dekat jendela dan aktifkan grid 3×3', shotSize: 'Close Up', cameraAngle: 'High Angle', cameraMovement: 'Static Shot', narration: 'Pertama, dekatkan ke cahaya alami jendela dan nyalakan Grid.', audio: 'Instruksi langkah 1', durationSec: 8 },
      { sceneNumber: 3, illustrationId: 'mobile-tutorial', visualDescription: 'Langkah 2: Ketuk fokus di layar & turunkan sedikit eksposur', shotSize: 'Close Up', cameraAngle: 'High Angle', cameraMovement: 'Push In', narration: 'Kedua, ketuk objek di layar lalu atur cahaya agar seimbang.', audio: 'Instruksi langkah 2', durationSec: 9 },
      { sceneNumber: 4, illustrationId: 'product-hero', visualDescription: 'Langkah 3: Bandingkan hasil Sebelum & Sesudah + ajakan simpan', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: 'Selesai! Simpan video ini agar mudah dicoba kapan saja.', audio: 'Musik penutup + CTA', durationSec: 8 },
    ],
  },
  {
    id: 'tpl-edukasi',
    name: 'Video Edukasi',
    category: 'Edukasi',
    frames: [
      { sceneNumber: 1, illustrationId: 'speaker-medium', visualDescription: 'Hook pertanyaan edukatif dengan teks besar di layar', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: 'Kenapa foto di dalam ruangan sering buram? Ini 2 penyebab utamanya!', audio: 'Suara narator jelas', durationSec: 5 },
      { sceneNumber: 2, illustrationId: 'hands-detail', visualDescription: 'Visual contoh kesalahan vs cara memegang HP yang benar', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: 'Pertama lensa kotor, kedua tangan goyang saat cahaya kurang.', audio: 'VO edukasi', durationSec: 10 },
      { sceneNumber: 3, illustrationId: 'mobile-tutorial', visualDescription: 'Demonstrasi solusi cepat yang langsung bisa diterapkan', shotSize: 'Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Push In', narration: 'Bersihkan lensa, pegang dua tangan, dan dekati jendela.', audio: 'VO solusi', durationSec: 10 },
      { sceneNumber: 4, illustrationId: 'speaker-medium', visualDescription: 'Ringkasan 3 poin + ajakan bagikan ke teman', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: 'Bagikan tips singkat ini ke grup komunitas Anda ya!', audio: 'CTA + musik', durationSec: 5 },
    ],
  },
  {
    id: 'tpl-testimoni',
    name: 'Video Testimoni',
    category: 'Komunitas',
    frames: [
      { sceneNumber: 1, illustrationId: 'interview-ots', visualDescription: 'Narasumber menyampaikan kalimat paling berkesan di 5 detik awal', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: '"Awalnya saya bingung bikin konten UMKM, sekarang jauh lebih percaya diri!"', audio: 'Suara asli narasumber', durationSec: 7 },
      { sceneNumber: 2, illustrationId: 'food-table', visualDescription: 'B-Roll: Cuplikan karya foto/produk hasil latihan narasumber', shotSize: 'Close Up', cameraAngle: 'High Angle', cameraMovement: 'Panning', narration: 'Suara narasumber tetap berjalan menjelaskan perubahan hasil fotonya.', audio: 'Suara narasumber + B-roll', durationSec: 8 },
      { sceneNumber: 3, illustrationId: 'interview-ots', visualDescription: 'Narasumber memberi rekomendasi singkat dengan senyum tulus', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', narration: '"Materinya praktis dan mudah diikuti pemula. Terima kasih pelatihannya!"', audio: 'Suara asli narasumber', durationSec: 9 },
      { sceneNumber: 4, illustrationId: 'group-closing', visualDescription: 'Identitas nama narasumber + ajakan ikuti program berikutnya', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Pull Out', narration: 'Teks nama, peran, dan ajakan bergabung.', audio: 'Musik hangat penutup', durationSec: 6 },
    ],
  },
  {
    id: 'tpl-reels30',
    name: 'Video Reels 30 Detik',
    category: 'Media Sosial',
    frames: [
      { sceneNumber: 1, illustrationId: 'venue-wide', visualDescription: 'Opening Shot (0–4 dtk): Aksi pembuka paling menarik perhatian', shotSize: 'Wide Shot', cameraAngle: 'Eye Level', cameraMovement: 'Push In', narration: 'Teks Hook besar: "30 Detik Keseruan Workshop Hari Ini!"', audio: 'Beat awal musik', durationSec: 4 },
      { sceneNumber: 2, illustrationId: 'speaker-medium', visualDescription: 'Establishing & Activity (5–10 dtk): Suasana peserta belajar aktif', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Panning', narration: 'Dari teori dasar langsung praktik kamera smartphone.', audio: 'Musik ritmis', durationSec: 6 },
      { sceneNumber: 3, illustrationId: 'hands-detail', visualDescription: 'Detail Shot (11–16 dtk): Detail tangan, lensa, dan objek praktik', shotSize: 'Close Up', cameraAngle: 'High Angle', cameraMovement: 'Static Shot', narration: 'Perhatikan komposisi, cahaya alami, dan kestabilan tangan.', audio: 'Musik ritmis', durationSec: 6 },
      { sceneNumber: 4, illustrationId: 'interview-ots', visualDescription: 'Human Interest (17–24 dtk): Senyum bangga peserta menunjukkan hasil foto', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Tracking', narration: 'Satu kalimat kesan singkat dari peserta.', audio: 'Suara peserta / VO', durationSec: 8 },
      { sceneNumber: 5, illustrationId: 'group-closing', visualDescription: 'Closing Shot (25–30 dtk): Kebersamaan tim + Call to Action', shotSize: 'Full Shot', cameraAngle: 'Eye Level', cameraMovement: 'Pull Out', narration: 'Simpan & ikuti karya kami selanjutnya!', audio: 'Musik akhir + CTA', durationSec: 6 },
    ],
  },
];

export const PRACTICE_PHOTO_TASKS: PracticePhotoTask[] = [
  {
    id: 'task-rot',
    title: '1. Rule of Thirds',
    shortDesc: 'Tempatkan subjek utama tepat pada titik potong garis sepertiga.',
    visualType: 'rule-of-thirds',
    instructions: 'Aktifkan garis bantu Grid 3×3, pilih satu objek utama di sekitar lokasi, dan posisikan di 1/3 kiri atau kanan bingkai dengan ruang pandang lega.',
    tips: 'Jangan biarkan garis horison miring; cek keseimbangan ruang kosong di sisi berlawanan.',
    successCriteria: [
      'Subjek utama berada jelas pada garis/titik sepertiga',
      'Fokus tajam pada subjek utama',
      'Garis horison dan tepi bingkai rapi',
    ],
    recommendedGuide: 'kegiatan',
    recommendedOverlay: 'rule-of-thirds',
  },
  {
    id: 'task-light',
    title: '2. Natural Lighting',
    shortDesc: 'Manfaatkan cahaya alami jendela atau area teduh tanpa flash.',
    visualType: 'lighting-natural-golden',
    instructions: 'Cari jendela, pintu terbuka, atau cahaya alami sekitar lokasi. Matikan flash HP dan potret subjek dengan arah cahaya menyamping (side light) atau depan lembut.',
    tips: 'Jika bayangan terlalu gelap, geser sedikit sudut tubuh subjek menghadap jendela.',
    successCriteria: [
      'Menggunakan cahaya alami tanpa flash HP',
      'Tidak underexposed (gelap) atau overexposed (silau putih)',
      'Tekstur dan warna terlihat natural',
    ],
    recommendedGuide: 'produk',
    recommendedOverlay: 'product',
  },
  {
    id: 'task-angle',
    title: '3. Creative Angle',
    shortDesc: 'Keluar dari sudut berdiri biasa dengan Low Angle, High Angle, atau Framing.',
    visualType: 'camera-angles',
    instructions: 'Ambil foto dari sudut tidak biasa: berjongkok rendah (Low/Frog Eye), naik lebih tinggi (High/Bird Eye), atau bingkai subjek lewat celah pintu/kursi.',
    tips: 'Balik smartphone (lensa di bawah) untuk memperoleh sudut rendah ekstrem dengan mudah.',
    successCriteria: [
      'Sudut kamera terlihat jelas berbeda dari Eye Level biasa',
      'Perspektif memperkuat kesan dramatis atau estetis subjek',
      'Komposisi tetap seimbang dan tidak miring tak sengaja',
    ],
    recommendedGuide: 'pemandangan',
    recommendedOverlay: 'symmetry',
  },
  {
    id: 'task-human',
    title: '4. Human Interest',
    shortDesc: 'Tangkap ekspresi alami, emosi, atau interaksi manusia yang bercerita.',
    visualType: 'portrait-human',
    instructions: 'Amati rekan peserta atau aktivitas di lokasi. Tangkap momen tulus saat berdiskusi, tersenyum, atau serius berkarya—utamakan izin dan kenyamanan subjek.',
    tips: 'Gunakan Eye Level dan ketuk wajah/mata subjek agar fokus tajam pada ekspresinya.',
    successCriteria: [
      'Memperlihatkan ekspresi atau aktivitas manusia yang alami',
      'Foto langsung bercerita tentang suasana kegiatan',
      'Menghormati privasi dan kenyamanan subjek',
    ],
    recommendedGuide: 'manusia',
    recommendedOverlay: 'portrait',
  },
  {
    id: 'task-detail',
    title: '5. Detail Shot',
    shortDesc: 'Sorot jarak dekat tekstur, tangan berkarya, atau atribut kunci kegiatan.',
    visualType: 'product-food-detail',
    instructions: 'Dekati objek kecil yang bermakna (tangan mencatat, motif batik, hidangan, alat kamera, atau tanda pengenal) tanpa memakai digital zoom berlebihan.',
    tips: 'Jaga jarak minimal 15–20 cm agar lensa tetap bisa mengunci fokus sangat tajam.',
    successCriteria: [
      'Objek detail mengisi sebagian besar bingkai',
      'Tekstur terlihat sangat tajam dan jelas',
      'Latar belakang bersih tidak mengganggu fokus',
    ],
    recommendedGuide: 'makanan',
    recommendedOverlay: 'center',
  },
];

export const VIDEO_CHALLENGE_STRUCTURE = [
  { step: '1. Opening Shot', duration: '3–5 dtk', desc: 'Klip paling menarik perhatian (Hook) untuk pembuka cerita.' },
  { step: '2. Establishing Shot', duration: '4–5 dtk', desc: 'Wide Shot memperlihatkan lokasi dan suasana pelatihan/kegiatan.' },
  { step: '3. Activity Shot', duration: '6–8 dtk', desc: 'Medium Shot menunjukkan aktivitas utama atau interaksi peserta.' },
  { step: '4. Detail Shot', duration: '4–6 dtk', desc: 'Close Up tangan berkarya, objek produk, atau catatan penting.' },
  { step: '5. Testimonial / Human Interest', duration: '6–10 dtk', desc: 'Medium Close Up kutipan singkat atau ekspresi hangat peserta.' },
  { step: '6. Closing Shot', duration: '4–6 dtk', desc: 'Penutup kebersamaan kelompok beserta teks identitas & Call to Action.' },
];

export const VIDEO_CHALLENGE_TIMELINE = [
  { phase: 'Tahap 1 — Pengambilan Foto', minutes: 10, desc: 'Selesaikan misi 1 Lokasi, 5 Foto, 10 Menit.' },
  { phase: 'Tahap 2 — Pengambilan Video', minutes: 15, desc: 'Rekam minimal 5 klip vertikal 9:16 dengan 3 variasi shot.' },
  { phase: 'Tahap 3 — Editing Video', minutes: 10, desc: 'Susun klip 30–45 detik, tambahkan teks, musik, dan cek audio.' },
  { phase: 'Tahap 4 — Pengumpulan & Evaluasi', minutes: 5, desc: 'Lakukan checklist akhir dan evaluasi mandiri sebelum dikumpulkan.' },
];

export const VIDEO_SUBMISSION_CHECKLIST = [
  { id: 'vc-durasi', label: 'Durasi akhir video berada di rentang 30–45 detik' },
  { id: 'vc-rasio', label: 'Format konsisten vertikal 9:16 (rekomendasi 1080p, 30 fps)' },
  { id: 'vc-klip', label: 'Memuat minimal 5 klip dengan minimal 3 variasi shot size' },
  { id: 'vc-struktur', label: 'Memiliki alur jelas: Opening (Hook), Main Content, dan Closing' },
  { id: 'vc-audio', label: 'Audio narasi/testimoni terdengar jernih dan musik tidak menenggelamkan suara' },
  { id: 'vc-etika', label: 'Mematuhi etika digital (izin subjek, musik berlisensi aman, tanpa hoaks)' },
];
