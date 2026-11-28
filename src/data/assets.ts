import type { AspectRatioType, CameraObjectGuide, CameraOverlayType, ShotItem } from '../types';

export const GENERATED_IMAGES = {
  heroWorkshop: '/src/assets/images/hero_workshop_banner_1795878681080.jpg',
  exposureScene: '/src/assets/images/sim_exposure_scene_1795878682157.jpg',
  portraitCommunity: '/src/assets/images/guide_portrait_community_1795878682335.jpg',
  umkmProduct: '/src/assets/images/guide_umkm_product_1795878684706.jpg',
  foodPhotography: '/src/assets/images/guide_food_photography_1795878685391.jpg',
  eventDocumentary: '/src/assets/images/guide_event_documentary_1795878685052.jpg',
} as const;

export const DAILY_TIPS = [
  {
    title: 'Bersihkan lensa HP sebelum memotret',
    body: 'Sidik jari dan debu membuat foto berkabut dan cahaya menyebar. Seka lembut dengan kain mikrofiber atau ujung baju bersih setiap sebelum sesi foto.',
    category: 'Persiapan Cepat',
  },
  {
    title: 'Manfaatkan cahaya jendela di sisi objek',
    body: 'Cahaya alami dari jendela (side light) menciptakan dimensi lembut tanpa bayangan keras—sangat ideal untuk foto produk UMKM dan potret wajah.',
    category: 'Pencahayaan',
  },
  {
    title: 'Aktifkan garis bantu Grid 3×3',
    body: 'Letakkan mata subjek atau objek utama di titik potong garis sepertiga agar foto langsung terasa seimbang dan rapi.',
    category: 'Komposisi',
  },
  {
    title: 'Hindari digital zoom, majulah mendekat',
    body: 'Memperbesar dengan cubit layar (digital zoom) memecah ketajaman gambar. Melangkah mendekat menghasilkan detail lebih tajam dan jernih.',
    category: 'Kamera Smartphone',
  },
  {
    title: 'Rekam 2 detik lebih awal dan lebih akhir',
    body: 'Saat merekam video, diam sejenak 2 detik sebelum bergerak dan 2 detik setelah selesai agar proses trim saat editing jauh lebih rapi.',
    category: 'Videografi',
  },
  {
    title: 'Kunci fokus dan turunkan sedikit eksposur',
    body: 'Ketuk layar pada objek utama lalu geser ikon matahari sedikit ke bawah agar warna lebih kaya dan area terang tidak pecah putih.',
    category: 'Eksposur',
  },
];

export const CAMERA_OBJECT_GUIDES: CameraObjectGuide[] = [
  {
    id: 'manusia',
    label: 'Foto Manusia',
    recommendedOverlay: 'portrait',
    recommendedRatio: '4:3',
    composition: 'Rule of Thirds — sejajarkan mata pada garis sepertiga atas dengan ruang pandang (nose room) yang lega.',
    angle: 'Eye Level (sejajar mata) agar tampak natural, akrab, dan menghargai karakter subjek.',
    lighting: 'Natural Soft Light dari jendela di sisi 45° atau tempat teduh menghadap area terang.',
    cameraPosition: 'Berjarak 1–2 meter menggunakan lensa utama 1× (atau 2× jika tersedia) agar proporsi wajah tidak melengkung.',
    framing: 'Sisakan headroom secukupnya (tidak terlalu sempit dan tidak terlalu kosong), hindari memotong tepat di persendian.',
    avoidMistakes: [
      'Memotret tepat di bawah matahari terik siang hari (bayangan gelap di bawah mata).',
      'Latar belakang tiang atau garis yang tampak menembus kepala subjek.',
      'Menggunakan lensa ultra-wide terlalu dekat sehingga wajah terdistorsi.',
    ],
  },
  {
    id: 'produk',
    label: 'Foto Produk',
    recommendedOverlay: 'product',
    recommendedRatio: '1:1',
    composition: 'Center Composition atau Rule of Thirds dengan ruang negatif bersih untuk teks promosi UMKM.',
    angle: 'Eye Level untuk produk botol/kemasan tinggi, atau 45° untuk produk dengan detail atas & samping.',
    lighting: 'Soft Side Light dari jendela + kertas putih/karton di sisi berlawanan sebagai reflektor bayangan.',
    cameraPosition: 'Stabilkan HP dengan dua tangan atau tripod mini; jaga garis vertikal kemasan tetap lurus.',
    framing: 'Berikan margin 15–20% di sekeliling produk agar aman saat dipotong untuk katalog atau marketplace.',
    avoidMistakes: [
      'Menyalakan flash HP langsung yang menimbulkan pantulan silau keras pada plastik/kaca.',
      'Latar belakang meja ramai sehingga produk utama tenggelam.',
      'Menggabungkan lampu ruangan kuning dengan cahaya jendela biru secara tidak seimbang.',
    ],
  },
  {
    id: 'makanan',
    label: 'Foto Makanan',
    recommendedOverlay: 'rule-of-thirds',
    recommendedRatio: '4:3',
    composition: 'Rule of Thirds atau Diagonal Balance dengan properti pendukung secukupnya (sendok, daun, minuman).',
    angle: '45° (sudut pandang orang duduk makan) untuk hidangan bertumpuk, atau 90° Flat Lay untuk aneka menu di meja.',
    lighting: 'Side-Back Light alami dari jendela untuk menonjolkan kilau kuah, tekstur lauk, dan kesegaran warna.',
    cameraPosition: 'Pastikan HP tidak menutupi sumber cahaya sehingga tidak muncul bayangan tangan di atas piring.',
    framing: 'Tampilkan porsi makanan mengisi 60–75% bingkai dengan titik fokus di garnish atau bagian paling menggugah.',
    avoidMistakes: [
      'Menggunakan lampu kuning pekat yang membuat warna nasi atau sayur tampak kusam.',
      'Memotret terlalu jauh hingga piring tampak kecil dan meja kosong mendominasi.',
      'Tepi piring kotor oleh tumpahan saus yang belum dilap.',
    ],
  },
  {
    id: 'kegiatan',
    label: 'Foto Kegiatan',
    recommendedOverlay: 'rule-of-thirds',
    recommendedRatio: '16:9',
    composition: 'Gabungkan Wide Shot suasana ruangan, Medium Shot interaksi peserta, dan Close Up ekspresi/catatan.',
    angle: 'Eye Level untuk kedekatan cerita, High Angle ringan untuk memperlihatkan banyaknya peserta.',
    lighting: 'Manfaatkan pencahayaan ruangan merata; hindari membelakangi jendela terang atau layar proyektor silau.',
    cameraPosition: 'Bergerak aktif di sisi ruangan tanpa menghalangi peserta; tunggu momen ekspresi alami.',
    framing: 'Pastikan spanduk/identitas kegiatan terbaca utuh pada foto establishing dan tidak terpotong tanggung.',
    avoidMistakes: [
      'Hanya memotret dari belakang punggung peserta tanpa memperlihatkan wajah dan ekspresi.',
      'Foto blur karena menekan tombol saat tangan masih bergerak.',
      'Mengabaikan izin publikasi bila ada anak-anak atau momen sensitif.',
    ],
  },
  {
    id: 'kelompok',
    label: 'Foto Kelompok',
    recommendedOverlay: 'symmetry',
    recommendedRatio: '16:9',
    composition: 'Symmetry & keseimbangan baris: barisan depan duduk/sedikit membungkuk, barisan belakang berdiri mengisi celah.',
    angle: 'Eye Level atau sedikit High Angle agar seluruh wajah barisan belakang tetap terlihat jelas.',
    lighting: 'Cari tempat teduh dengan cahaya merata (open shade) agar semua wajah mendapat terang yang sama.',
    cameraPosition: 'Jarak cukup lebar dengan lensa utama 1×; aktifkan timer 3 detik atau ambil 3 jepretan beruntun.',
    framing: 'Sisakan ruang kiri-kanan dan atas yang seimbang; pastikan tidak ada wajah yang terpotong di tepi bingkai.',
    avoidMistakes: [
      'Menggunakan ultra-wide terlalu dekat sehingga orang di ujung kiri-kanan terlihat melebar.',
      'Hanya mengambil satu jepretan (risiko ada peserta yang berkedip).',
      'Barisan belakang tertutup kepala barisan depan.',
    ],
  },
  {
    id: 'pemandangan',
    label: 'Foto Pemandangan',
    recommendedOverlay: 'rule-of-thirds',
    recommendedRatio: '16:9',
    composition: 'Rule of Thirds: letakkan garis cakrawala di 1/3 bawah (jika langit dramatis) atau 1/3 atas (jika daratan menarik).',
    angle: 'Eye Level atau Low Angle dengan memasukkan elemen depan (foreground) untuk menciptakan kedalaman.',
    lighting: 'Golden Hour (06.00–08.00 atau 16.00–17.30) untuk warna hangat dan bayangan lembut memanjang.',
    cameraPosition: 'Pastikan garis horison benar-benar datar menggunakan garis bantu Grid.',
    framing: 'Gunakan Leading Lines seperti jalan setapak, pagar, atau tepi sungai untuk menuntun pandangan mata.',
    avoidMistakes: [
      'Garis cakrawala miring ke kiri atau kanan.',
      'Langit putih polos (overexposed) karena tidak mengaktifkan HDR atau menurunkan eksposur.',
      'Tidak ada titik fokus utama sehingga foto terasa kosong.',
    ],
  },
];

export interface SmartPhotoRecommendation {
  id: string;
  label: string;
  subtitle: string;
  cameraGuideId: CameraObjectGuide['id'];
  overlay: CameraOverlayType;
  aspectRatio: AspectRatioType;
  angle: string;
  composition: string;
  lightDirection: string;
  framing: string;
  cameraSettings: string;
  visualType: string;
  imageUrl?: string;
  commonMistakes: string[];
  checklist: string[];
}

export const SMART_PHOTO_RECOMMENDATIONS: SmartPhotoRecommendation[] = [
  {
    id: 'orang',
    label: 'Orang / Potret',
    subtitle: 'Wajah, tokoh komunitas, human interest',
    cameraGuideId: 'manusia',
    overlay: 'portrait',
    aspectRatio: '4:3',
    angle: 'Eye Level sejajar mata agar natural dan ramah',
    composition: 'Rule of Thirds — letakkan mata pada 1/3 atas bingkai',
    lightDirection: 'Soft Side Light 45° dari jendela atau tempat teduh menghadap cahaya',
    framing: 'Medium Close Up / Medium Shot dengan headroom pas dan latar bersih',
    cameraSettings: 'Lensa 1× atau 2×, Portrait Mode (blur lembut secukupnya), ketuk mata untuk kunci fokus',
    visualType: 'portrait-guide',
    imageUrl: GENERATED_IMAGES.portraitCommunity,
    commonMistakes: ['Cahaya matahari tepat di atas kepala', 'Tiang/garis memotong belakang kepala', 'Terlalu dekat memakai ultra-wide'],
    checklist: ['Lensa sudah bersih', 'Latar belakang rapi tidak mengganggu', 'Mata subjek tajam & fokus', 'Izin memotret sudah disepakati'],
  },
  {
    id: 'produk',
    label: 'Produk UMKM',
    subtitle: 'Kemasan, kerajinan, katalog jualan',
    cameraGuideId: 'produk',
    overlay: 'product',
    aspectRatio: '1:1',
    angle: 'Eye Level (kemasan tinggi) atau 45° (kerajinan/detail)',
    composition: 'Center Composition atau Rule of Thirds dengan ruang bersih di sekeliling',
    lightDirection: 'Side Light alami dari jendela + reflektor kertas putih di sisi gelap',
    framing: 'Sisakan margin 15–20% agar logo/label produk utuh dan mudah di-crop',
    cameraSettings: 'Lensa 1×, HDR aktif bila kontras tinggi, matikan flash langsung, turunkan EV sedikit bila label silau',
    visualType: 'product-guide',
    imageUrl: GENERATED_IMAGES.umkmProduct,
    commonMistakes: ['Flash langsung memantul di plastik', 'Meja penuh barang lain', 'Label kemasan miring atau buram'],
    checklist: ['Label produk menghadap kamera & terbaca', 'Alas dan latar bersih serasi', 'Tanpa bayangan HP/tangan', 'Ambil 1 foto utama + 1 foto detail tekstur'],
  },
  {
    id: 'makanan',
    label: 'Makanan & Minuman',
    subtitle: 'Kuliner rumahan, menu katering, minuman',
    cameraGuideId: 'makanan',
    overlay: 'rule-of-thirds',
    aspectRatio: '4:3',
    angle: '45° (perspektif makan) atau 90° Flat Lay (banyak hidangan)',
    composition: 'Rule of Thirds dengan elemen pendukung (sendok, daun segar, minuman)',
    lightDirection: 'Side-Back Light dari jendela agar tekstur dan kilau makanan menonjol',
    framing: 'Isi 65–75% bingkai dengan hidangan utama sebagai pusat perhatian',
    cameraSettings: 'Lensa 1×, matikan flash, ketuk fokus di bagian depan/garnish makanan',
    visualType: 'food-guide',
    imageUrl: GENERATED_IMAGES.foodPhotography,
    commonMistakes: ['Bayangan HP jatuh ke piring', 'Tepi piring kotor', 'Cahaya lampu ruangan terlalu kuning'],
    checklist: ['Tepi piring sudah rapi & bersih', 'Cahaya datang dari samping/belakang', 'Warna terlihat segar alami', 'Properti tidak menutupi menu utama'],
  },
  {
    id: 'kegiatan',
    label: 'Kegiatan & Acara',
    subtitle: 'Pelatihan, pengajian, seminar, bakti sosial',
    cameraGuideId: 'kegiatan',
    overlay: 'rule-of-thirds',
    aspectRatio: '16:9',
    angle: 'Eye Level untuk kedekatan, sedikit High Angle untuk menunjukkan keramaian',
    composition: 'Variasi 3 jenis foto: Wide (lokasi), Medium (interaksi), Close Up (detail/ekspresi)',
    lightDirection: 'Manfaatkan cahaya ruangan/jendela merata; hindari memotret menantang jendela silau',
    framing: 'Pastikan banner/nama kegiatan utuh terbaca di foto pembuka',
    cameraSettings: 'Lensa 1× & 0.5× (saat butuh luas), HDR aktif, pegang stabil dua tangan',
    visualType: 'event-guide',
    imageUrl: GENERATED_IMAGES.eventDocumentary,
    commonMistakes: ['Semua foto hanya punggung peserta', 'Foto goyang karena terburu-buru', 'Banner acara terpotong'],
    checklist: ['Sudah ambil foto suasana luas (Wide)', 'Ada foto ekspresi/interaksi peserta', 'Ada foto detail aktivitas', 'Menjaga privasi dan etika dokumentasi'],
  },
  {
    id: 'bangunan',
    label: 'Bangunan & Lokasi',
    subtitle: 'Masjid, aula kegiatan, gerai UMKM, arsitektur',
    cameraGuideId: 'pemandangan',
    overlay: 'symmetry',
    aspectRatio: '16:9',
    angle: 'Eye Level lurus atau Low Angle halus untuk kesan megah',
    composition: 'Symmetry & Leading Lines (pagar, koridor, jalan masuk menuju bangunan)',
    lightDirection: 'Pagi atau sore hari (Golden Hour) agar fasad bangunan berdimensi',
    framing: 'Jaga garis vertikal tiang/dinding tetap tegak sejajar grid',
    cameraSettings: 'Lensa 1× atau 0.5× (jaga jarak agar tidak miring ekstrem), aktifkan Grid dan HDR',
    visualType: 'leading-lines',
    commonMistakes: ['Garis bangunan miring jatuh', 'Kabel/sampah mengganggu sudut depan', 'Langit putih polos terbakar'],
    checklist: ['Garis horison dan vertikal lurus', 'Papan nama/identitas lokasi jelas', 'Sudut pandang bebas halangan', 'Eksposur langit dan bangunan seimbang'],
  },
  {
    id: 'pemandangan',
    label: 'Pemandangan Alam',
    subtitle: 'Taman, sawah, ruang terbuka, langit senja',
    cameraGuideId: 'pemandangan',
    overlay: 'rule-of-thirds',
    aspectRatio: '16:9',
    angle: 'Eye Level atau sedikit Low Angle dengan foreground (daun/jalan)',
    composition: 'Rule of Thirds — garis cakrawala di 1/3 atas atau 1/3 bawah (bukan di tengah pas)',
    lightDirection: 'Golden Hour pagi (06.00–08.00) atau sore (16.00–17.30)',
    framing: 'Bangun 3 lapisan kedalaman: Foreground, Midground, Background',
    cameraSettings: 'Lensa 1× atau Ultra-Wide 0.5×, HDR aktif, kunci fokus di area tengah jarak',
    visualType: 'depth',
    commonMistakes: ['Cakrawala miring', 'Tidak ada objek pembanding skala', 'Terlalu gelap di daratan saat matahari terbenam'],
    checklist: ['Garis cakrawala sejajar grid', 'Ada elemen depan sebagai kedalaman', 'Warna langit tidak overexposed', 'Komposisi punya titik fokus jelas'],
  },
  {
    id: 'kelompok',
    label: 'Foto Kelompok',
    subtitle: 'Pengurus organisasi, peserta pelatihan, keluarga',
    cameraGuideId: 'kelompok',
    overlay: 'symmetry',
    aspectRatio: '16:9',
    angle: 'Eye Level atau sedikit lebih tinggi agar barisan belakang tampak penuh',
    composition: 'Symmetry berjenjang (depan duduk/menunduk ringan, belakang mengisi celah)',
    lightDirection: 'Cahaya merata di area teduh terbuka (hindari belang bayangan pohon)',
    framing: 'Margin kiri-kanan seimbang, pastikan seluruh wajah terlihat tanpa terpotong',
    cameraSettings: 'Lensa 1× (hindari ultra-wide terlalu dekat), ambil 3–4 foto beruntun dengan aba-aba',
    visualType: 'symmetry',
    commonMistakes: ['Orang di belakang tertutup kepala depan', 'Hanya 1 kali jepret padahal ada yang berkedip', 'Wajah di tepi melebar karena ultra-wide'],
    checklist: ['Semua wajah terlihat penuh di layar', 'Aba-aba jelas (1-2-3 senyum!)', 'Ambil minimal 3 jepretan cadangan', 'Cek cepat ketajaman sebelum bubar'],
  },
];

export interface SmartVideoRecommendation {
  id: string;
  label: string;
  subtitle: string;
  concept: string;
  hook: string;
  durationSec: number;
  durationLabel: string;
  resolution: string;
  aspectRatio: AspectRatioType;
  cameraMovement: string;
  audio: string;
  closing: string;
  defaultShots: Omit<ShotItem, 'id' | 'completed'>[];
}

export const SMART_VIDEO_RECOMMENDATIONS: SmartVideoRecommendation[] = [
  {
    id: 'dokumentasi-kegiatan',
    label: 'Dokumentasi Kegiatan',
    subtitle: 'Pelatihan, pengajian, rapat kerja, bakti sosial',
    concept: 'Ringkasan suasana kegiatan dari pembukaan, inti acara, antusiasme peserta, hingga kebersamaan akhir.',
    hook: 'Buka dengan 2–3 detik momen paling hidup (tepuk tangan, interaksi, atau judul kegiatan besar).',
    durationSec: 35,
    durationLabel: '30–45 detik',
    resolution: '1080p · 30 fps',
    aspectRatio: '9:16',
    cameraMovement: 'Dominan Static stabil + Panning perlahan dan Push In pendek',
    audio: 'Musik latar semangat lembut + 1 cuplikan suara narasumber/peserta yang jernih',
    closing: 'Foto/klip kebersamaan kelompok + teks nama kegiatan, tanggal, dan ajakan ikuti agenda berikutnya.',
    defaultShots: [
      { sceneNumber: 1, shotNumber: 1, subject: 'Spanduk & Lokasi Acara', description: 'Opening menampilkan suasana dan identitas kegiatan', shotSize: 'Wide Shot', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', audio: 'Musik pembuka + ambient lembut', durationSec: 4 },
      { sceneNumber: 2, shotNumber: 2, subject: 'Peserta & Narasumber', description: 'Suasana ruangan penuh peserta menyimak materi', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Panning', audio: 'Voice over ringkasan kegiatan', durationSec: 6 },
      { sceneNumber: 3, shotNumber: 3, subject: 'Aktivitas Praktik', description: 'Tangan peserta mencatat atau memotret dengan HP', shotSize: 'Close Up', cameraAngle: 'High Angle', cameraMovement: 'Static Shot', audio: 'Voice over / suara alami', durationSec: 5 },
      { sceneNumber: 4, shotNumber: 4, subject: 'Ekspresi / Testimoni', description: '1 peserta menyampaikan kesan singkat penuh senyum', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Push In', audio: 'Suara narasumber jernih', durationSec: 9 },
      { sceneNumber: 5, shotNumber: 5, subject: 'Foto & Salam Bersama', description: 'Peserta melambaikan tangan dengan teks penutup & CTA', shotSize: 'Full Shot', cameraAngle: 'Eye Level', cameraMovement: 'Pull Out', audio: 'Musik penutup + CTA', durationSec: 6 },
    ],
  },
  {
    id: 'reels',
    label: 'Reels / TikTok 30 Detik',
    subtitle: 'Konten cepat, dinamis, siap unggah vertikal',
    concept: 'Alur padat 5–6 klip pendek berdurasi 3–6 detik per klip dengan perpindahan ritmis mengikuti ketukan musik.',
    hook: 'Tampilkan hasil terbaik atau pertanyaan menarik di 2 detik pertama agar penonton berhenti menggulir.',
    durationSec: 30,
    durationLabel: '25–35 detik',
    resolution: '1080p · 30 fps',
    aspectRatio: '9:16',
    cameraMovement: 'Kombinasi Static, Push In halus, dan Tracking ringan',
    audio: 'Musik tren berlisensi bebas + teks subtitle besar yang mudah dibaca tanpa suara',
    closing: 'Tampilan puncak/kesimpulan + tombol ajakan Simpan & Bagikan.',
    defaultShots: [
      { sceneNumber: 1, shotNumber: 1, subject: 'Momen Hook Utama', description: 'Aksi paling menarik sebagai pembuka 3 detik', shotSize: 'Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Push In', audio: 'Beat musik pembuka + teks hook', durationSec: 4 },
      { sceneNumber: 2, shotNumber: 2, subject: 'Konteks Lokasi', description: 'Perlihatkan suasana tempat dan siapa yang terlibat', shotSize: 'Wide Shot', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', audio: 'Voice over singkat', durationSec: 5 },
      { sceneNumber: 3, shotNumber: 3, subject: 'Proses Aksi', description: 'Tahap pengerjaan atau interaksi utama secara dinamis', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Tracking', audio: 'Voice over poin utama', durationSec: 6 },
      { sceneNumber: 4, shotNumber: 4, subject: 'Detail Kunci', description: 'Sorotan dekat tekstur, senyum, atau hasil karya', shotSize: 'Extreme Close Up', cameraAngle: 'High Angle', cameraMovement: 'Static Shot', audio: 'Musik naik + teks poin', durationSec: 5 },
      { sceneNumber: 5, shotNumber: 5, subject: 'Hasil Akhir & CTA', description: 'Hasil akhir ditampilkan dengan ajakan simpan/komentar', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Pull Out', audio: 'Musik penutup + CTA', durationSec: 6 },
    ],
  },
  {
    id: 'promosi-produk',
    label: 'Promosi Produk UMKM',
    subtitle: 'Katalog hidup, keunggulan produk, ajakan beli',
    concept: 'Tunjukkan masalah sederhana, perkenalkan produk sebagai solusi, perlihatkan detail kualitas, lalu arahkan cara pesan.',
    hook: 'Tunjukkan produk beraksi (misal menuang madu, membuka kemasan batik, menyeduh kopi) dalam 3 detik awal.',
    durationSec: 30,
    durationLabel: '25–40 detik',
    resolution: '1080p · 30 fps',
    aspectRatio: '9:16',
    cameraMovement: 'Arc mengelilingi produk + Push In ke tekstur kemasan',
    audio: 'Voice over ramah + suara alami produk (tuangan/kemasan) + musik ceria lembut',
    closing: 'Produk rapi di meja + teks harga/kontak WhatsApp/lokasi UMKM.',
    defaultShots: [
      { sceneNumber: 1, shotNumber: 1, subject: 'Aksi Produk (Hook)', description: 'Detail produk saat digunakan atau dibuka kemasannya', shotSize: 'Close Up', cameraAngle: 'High Angle', cameraMovement: 'Push In', audio: 'Suara alami + hook voice over', durationSec: 5 },
      { sceneNumber: 2, shotNumber: 2, subject: 'Tampilan Utuh Produk', description: 'Produk diletakkan rapi di dekat jendela bercahaya lembut', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Arc', audio: 'Voice over keunggulan 1', durationSec: 6 },
      { sceneNumber: 3, shotNumber: 3, subject: 'Detail Bahan & Label', description: 'Sorot dekat tekstur bahan, jahitan, atau label halal/komposisi', shotSize: 'Extreme Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Panning', audio: 'Voice over keunggulan 2', durationSec: 5 },
      { sceneNumber: 4, shotNumber: 4, subject: 'Pemilik / Pengguna', description: 'Ekspresi puas saat memakai atau mencicipi produk', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', audio: 'Testimoni singkat / voice over', durationSec: 7 },
      { sceneNumber: 5, shotNumber: 5, subject: 'Produk & Info Pesan', description: 'Semua varian produk berjajar dengan teks cara order', shotSize: 'Wide Shot', cameraAngle: 'High Angle', cameraMovement: 'Pull Out', audio: 'CTA pemesanan + musik', durationSec: 7 },
    ],
  },
  {
    id: 'tutorial',
    label: 'Video Tutorial Singkat',
    subtitle: 'Langkah demi langkah, tips praktis, cara pakai',
    concept: 'Format terstruktur: Hasil akhir (Hook) -> Langkah 1, 2, 3 yang jelas -> Ringkasan hasil.',
    hook: 'Perlihatkan hasil jadi terlebih dahulu: "Begini cara mudah membuat ... hanya dalam 3 langkah!"',
    durationSec: 40,
    durationLabel: '35–50 detik',
    resolution: '1080p · 30 fps',
    aspectRatio: '9:16',
    cameraMovement: 'Static di tripod/sandaran agar tangan dan langkah terlihat sangat jelas',
    audio: 'Suara instruksi jelas di ruangan tenang + subtitle langkah bernomor',
    closing: 'Perbandingan sebelum-sesudah + ajakan simpan video untuk dicoba nanti.',
    defaultShots: [
      { sceneNumber: 1, shotNumber: 1, subject: 'Hasil Jadi & Pembicara', description: 'Perlihatkan hasil akhir dan sebutkan manfaat tutorial', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', audio: 'Suara pembicara (Hook)', durationSec: 6 },
      { sceneNumber: 2, shotNumber: 2, subject: 'Langkah 1', description: 'Demonstrasi persiapan alat/bahan dari sudut atas jelas', shotSize: 'Close Up', cameraAngle: 'High Angle', cameraMovement: 'Static Shot', audio: 'Instruksi langkah 1', durationSec: 8 },
      { sceneNumber: 3, shotNumber: 3, subject: 'Langkah 2', description: 'Proses utama pengerjaan terlihat fokus dan tidak terhalang', shotSize: 'Close Up', cameraAngle: 'High Angle', cameraMovement: 'Push In', audio: 'Instruksi langkah 2', durationSec: 10 },
      { sceneNumber: 4, shotNumber: 4, subject: 'Langkah 3', description: 'Penyelesaian akhir atau pengecekan detail', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', audio: 'Instruksi langkah 3', durationSec: 8 },
      { sceneNumber: 5, shotNumber: 5, subject: 'Hasil Akhir & Penutup', description: 'Tunjukkan hasil akhir dan ajak penonton mencoba', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', audio: 'Penutup + ajakan simpan', durationSec: 8 },
    ],
  },
  {
    id: 'testimoni',
    label: 'Video Testimoni',
    subtitle: 'Kesan peserta pelatihan, ulasan pelanggan UMKM',
    concept: 'Wawancara singkat 1–2 pertanyaan kunci disisipi potongan klip aktivitas (B-roll) agar tidak membosankan.',
    hook: 'Mulai langsung dari kalimat paling menyentuh atau antusias dari narasumber.',
    durationSec: 30,
    durationLabel: '25–40 detik',
    resolution: '1080p · 30 fps',
    aspectRatio: '9:16',
    cameraMovement: 'Static stabil untuk wawancara + B-roll Panning/Close Up',
    audio: 'Prioritas utama: rekam dekat mulut atau gunakan clip-on mic di tempat minim bising',
    closing: 'Senyum narasumber + teks nama, peran, dan pesan penutup.',
    defaultShots: [
      { sceneNumber: 1, shotNumber: 1, subject: 'Narasumber (Kutipan Inti)', description: 'Pernyataan pembuka paling berkesan dari narasumber', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', audio: 'Suara asli narasumber', durationSec: 6 },
      { sceneNumber: 2, shotNumber: 2, subject: 'B-Roll Aktivitas', description: 'Potongan kegiatan atau produk yang sedang dibicarakan', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Panning', audio: 'Suara narasumber tetap berjalan', durationSec: 6 },
      { sceneNumber: 3, shotNumber: 3, subject: 'Narasumber (Manfaat)', description: 'Penjelasan manfaat nyata yang dirasakan narasumber', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', audio: 'Suara asli narasumber', durationSec: 8 },
      { sceneNumber: 4, shotNumber: 4, subject: 'Detail Pendukung', description: 'Close up detail kegiatan/hasil karya', shotSize: 'Close Up', cameraAngle: 'High Angle', cameraMovement: 'Static Shot', audio: 'Suara narasumber + musik lembut', durationSec: 5 },
      { sceneNumber: 5, shotNumber: 5, subject: 'Penutup & Identitas', description: 'Senyum narasumber + teks nama dan ajakan bergabung', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', audio: 'Ajakan narasumber + musik', durationSec: 5 },
    ],
  },
  {
    id: 'video-profil',
    label: 'Video Profil Organisasi / Usaha',
    subtitle: 'Pengenalan PAC Fatayat NU, komunitas, atau brand UMKM',
    concept: 'Memperkenalkan siapa kita, nilai/visi yang dibawa, aktivitas nyata di lapangan, dan cara terhubung.',
    hook: 'Visual kuat kebersamaan komunitas atau proses berkarya disertai 1 kalimat visi yang hangat.',
    durationSec: 45,
    durationLabel: '40–60 detik',
    resolution: '1080p · 30 fps',
    aspectRatio: '16:9',
    cameraMovement: 'Kombinasi Wide Establishing, Panning lembut, Tracking, dan Static wawancara',
    audio: 'Narasi tenang meyakinkan + musik inspiratif + 1 kutipan ketua/pendiri',
    closing: 'Logo/nama organisasi, slogan, alamat media sosial, dan salam hangat.',
    defaultShots: [
      { sceneNumber: 1, shotNumber: 1, subject: 'Lokasi & Identitas', description: 'Tampilan luas sekretariat/tempat kegiatan atau papan nama', shotSize: 'Extreme Long Shot', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', audio: 'Musik inspiratif + narasi pembuka', durationSec: 6 },
      { sceneNumber: 2, shotNumber: 2, subject: 'Ragam Kegiatan', description: 'Kolase aktivitas anggota saat belajar, berdiskusi, dan berkarya', shotSize: 'Medium Shot', cameraAngle: 'Eye Level', cameraMovement: 'Panning', audio: 'Narasi misi organisasi', durationSec: 10 },
      { sceneNumber: 3, shotNumber: 3, subject: 'Ketua / Penggerak', description: 'Pernyataan singkat nilai dan semangat kebersamaan', shotSize: 'Medium Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Static Shot', audio: 'Suara asli narasumber', durationSec: 12 },
      { sceneNumber: 4, shotNumber: 4, subject: 'Dampak di Lapangan', description: 'Detail karya UMKM atau kegiatan sosial masyarakat', shotSize: 'Close Up', cameraAngle: 'Eye Level', cameraMovement: 'Tracking', audio: 'Narasi pencapaian & program', durationSec: 9 },
      { sceneNumber: 5, shotNumber: 5, subject: 'Tim & Kontak', description: 'Seluruh tim tersenyum bersama + info media sosial', shotSize: 'Full Shot', cameraAngle: 'Eye Level', cameraMovement: 'Pull Out', audio: 'Musik penutup + salam', durationSec: 8 },
    ],
  },
];
