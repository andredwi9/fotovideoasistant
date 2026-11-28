import type { GuideChapter } from '../types';
import { GENERATED_IMAGES } from './assets';

export const PHOTOGRAPHY_CHAPTERS: GuideChapter[] = [
  {
    id: 'photo-a',
    code: 'A',
    title: 'Dasar Fotografi',
    subtitle: 'Memahami esensi fotografi, fungsi, genre, dan kekuatan kamera smartphone.',
    lessons: [
      {
        id: 'p-a1',
        chapterId: 'photo-a',
        chapterTitle: 'A. Dasar Fotografi',
        title: 'Pengertian, Fungsi & Jenis Fotografi',
        summary:
          'Fotografi berarti "melukis dengan cahaya". Di era digital, foto berfungsi sebagai dokumentasi kegiatan, media edukasi, promosi UMKM, hingga penggerak kepedulian sosial.',
        visualType: 'photo-basics',
        imageUrl: GENERATED_IMAGES.heroWorkshop,
        steps: [
          'Tentukan tujuan foto sebelum menekan tombol shutter: apakah untuk dokumentasi, promosi, atau bercerita.',
          'Kenali jenis foto yang paling relevan: Portrait, Human Interest, Event, Product, Food, atau Landscape.',
          'Amati sumber cahaya utama di lokasi sebelum memilih posisi berdiri.',
        ],
        mistakes: [
          'Asal memotret tanpa tujuan pesan sehingga foto tidak punya subjek utama.',
          'Mengira foto bagus hanya bisa dihasilkan kamera mahal.',
        ],
        tips: [
          'Fokus pada cerita dan cahaya—kamera smartphone modern sudah sangat mumpuni untuk konten profesional.',
        ],
        miniChallenge: 'Ambil 1 foto di sekitar Anda yang langsung menjelaskan "apa yang sedang terjadi" tanpa perlu teks panjang.',
      },
      {
        id: 'p-a2',
        chapterId: 'photo-a',
        chapterTitle: 'A. Dasar Fotografi',
        title: 'Fotografi Menggunakan Smartphone',
        summary:
          'Keunggulan smartphone adalah ringan, selalu siap di saku, dan cepat dibagikan. Kuncinya ada pada kebersihan lensa, kestabilan tangan, dan pemilihan cahaya.',
        visualType: 'smartphone-grip',
        steps: [
          'Bersihkan kaca lensa kamera dengan kain lembut sebelum mulai memotret.',
          'Pegang ponsel dengan dua tangan dan rapatkan siku ke tubuh agar tidak goyang.',
          'Gunakan tombol volume sebagai tombol shutter alternatif bila tangan lebih stabil.',
        ],
        mistakes: [
          'Memotret sambil berjalan cepat dengan satu tangan.',
          'Lupa membersihkan noda jari pada lensa sehingga foto tampak berkabut.',
        ],
        tips: [
          'Aktifkan Grid 3×3 di pengaturan kamera bawaan agar komposisi otomatis lebih rapi setiap saat.',
        ],
        miniChallenge: 'Bandingkan 1 foto sebelum dan sesudah membersihkan lensa dengan memegang ponsel dua tangan.',
      },
    ],
  },
  {
    id: 'photo-b',
    code: 'B',
    title: 'Smartphone Camera',
    subtitle: 'Mengenal lensa, mode bawaan, grid, fokus, eksposur, dan perbedaan zoom.',
    lessons: [
      {
        id: 'p-b1',
        chapterId: 'photo-b',
        chapterTitle: 'B. Smartphone Camera',
        title: 'Kamera Utama, Wide, Ultra-Wide & Telephoto',
        summary:
          'Tiap lensa di smartphone memiliki sudut pandang berbeda: Utama/Wide (1×) paling tajam dan serbaguna, Ultra-Wide (0.5×) untuk ruangan sempit/acara luas, dan Telephoto (2×/3×) untuk potret dan detail.',
        visualType: 'camera-lenses',
        steps: [
          'Gunakan lensa utama 1× sebagai pilihan standar untuk kualitas paling tajam.',
          'Beralih ke Ultra-Wide (0.5×) saat mendokumentasikan aula penuh peserta atau bangunan besar.',
          'Gunakan Telephoto (2×/3×) jika tersedia untuk potret wajah agar proporsi lebih alami.',
        ],
        mistakes: [
          'Memotret wajah terlalu dekat memakai Ultra-Wide 0.5× hingga hidung atau tepi wajah tampak melebar.',
          'Memakai Ultra-Wide di ruangan redup (sensornya umumnya lebih kecil sehingga mudah berbintik/noise).',
        ],
        tips: [
          'Jika HP hanya memiliki 1 lensa utama, gunakan kaki Anda untuk maju/mundur menggantikan zoom.',
        ],
        miniChallenge: 'Potret 1 subjek yang sama dari jarak sesuai menggunakan lensa 0.5× (jika ada) dan 1× lalu bandingkan perspektifnya.',
      },
      {
        id: 'p-b2',
        chapterId: 'photo-b',
        chapterTitle: 'B. Smartphone Camera',
        title: 'Portrait Mode, HDR & Night Mode',
        summary:
          'Portrait Mode memisahkan subjek dengan blur latar lembut; HDR menyeimbangkan langit terang dan area bayangan; Night Mode menggabungkan beberapa bingkai di cahaya redup.',
        visualType: 'camera-modes',
        imageUrl: GENERATED_IMAGES.portraitCommunity,
        steps: [
          'Aktifkan Portrait Mode untuk foto orang atau produk dengan jarak 1–1.5 meter dan latar agak jauh.',
          'Aktifkan HDR otomatis saat memotret di dekat jendela terang atau di luar ruangan.',
          'Saat Night Mode aktif, tahan posisi ponsel selama 1–3 detik hingga proses penangkapan selesai.',
        ],
        mistakes: [
          'Memakai blur Portrait Mode terlalu ekstrem sehingga tepi jilbab/rambut terlihat terpotong kasar.',
          'Langsung menurunkan HP saat Night Mode masih memproses foto.',
        ],
        tips: [
          'Di banyak HP, intensitas blur Portrait Mode bisa dikurangi agar terlihat lebih natural seperti lensa profesional.',
        ],
        miniChallenge: 'Ambil 1 foto dekat jendela dengan HDR aktif dan amati detail di area terang serta bayangan.',
      },
      {
        id: 'p-b3',
        chapterId: 'photo-b',
        chapterTitle: 'B. Smartphone Camera',
        title: 'Grid, Focus, Exposure Compensation & Zoom',
        summary:
          'Ketuk layar untuk menentukan titik fokus, geser ikon matahari (EV) untuk mengatur terang-gelap, dan bedakan Optical Zoom (tajam dengan lensa) dengan Digital Zoom (memotong gambar).',
        visualType: 'focus-ev-zoom',
        steps: [
          'Aktifkan Grid 3×3 di pengaturan kamera ponsel.',
          'Ketuk tepat pada mata subjek atau produk untuk mengunci fokus (tekan tahan untuk AE/AF Lock).',
          'Geser ikon matahari naik/turun sedikit untuk menyesuaikan kecerahan sebelum memotret.',
          'Hindari mencubit layar berlebihan (Digital Zoom); dekati objek secara fisik jika tidak punya Optical Zoom.',
        ],
        mistakes: [
          'Tidak mengetuk layar sehingga kamera fokus ke latar belakang bukan ke subjek utama.',
          'Menggunakan Digital Zoom 5×–10× sehingga gambar pecah dan buram.',
        ],
        tips: [
          'Menurunkan Exposure Compensation sedikit (-0.3 hingga -0.7) sering membuat warna foto tampak lebih kaya dan dramatis.',
        ],
        miniChallenge: 'Ketuk objek di meja lalu geser slider eksposur ke atas dan ke bawah untuk melihat perbedaannya.',
      },
    ],
  },
  {
    id: 'photo-c',
    code: 'C',
    title: 'Exposure Triangle',
    subtitle: 'Memahami Aperture, ISO, Shutter Speed, Underexposure, dan Overexposure.',
    lessons: [
      {
        id: 'p-c1',
        chapterId: 'photo-c',
        chapterTitle: 'C. Exposure Triangle',
        title: 'Aperture, ISO & Shutter Speed',
        summary:
          'Segitiga Eksposur mengatur jumlah cahaya yang masuk ke sensor: Aperture (bukaan lensa/bokeh), Shutter Speed (kecepatan rana/bekukan gerak), dan ISO (sensitivitas cahaya/noise).',
        note: 'Catatan penting: Tidak semua smartphone menyediakan kontrol manual (Mode Pro) untuk Aperture, ISO, dan Shutter Speed. Bahkan pada smartphone dengan Mode Pro, bukaan lensa (Aperture) umumnya tetap (fixed) sehingga kontrol utama berada pada Exposure Compensation, ISO, dan Shutter Speed.',
        visualType: 'exposure-triangle',
        imageUrl: GENERATED_IMAGES.exposureScene,
        steps: [
          'Pahami peran ISO: angka kecil (100–200) paling bersih; ISO tinggi (1600+) lebih terang tapi menimbulkan bintik (noise).',
          'Pahami Shutter Speed: cepat (1/500s) membekukan gerakan; lambat (1/15s) membuat objek bergerak tampak blur.',
          'Pahami Aperture: angka f/ kecil (f/1.8) menangkap cahaya lebih banyak dan latar lebih kabur; angka besar (f/8–f/16) membuat depan hingga belakang tajam.',
        ],
        mistakes: [
          'Menaikkan ISO terlalu tinggi di ruangan redup tanpa mencari sumber cahaya tambahan.',
          'Memotret anak berlari dengan shutter terlalu lambat sehingga foto kabur.',
        ],
        tips: [
          'Cobalah langsung pengaruh ISO, Shutter Speed, dan Aperture pada modul Interactive Simulator di aplikasi ini!',
        ],
        miniChallenge: 'Buka Exposure Simulator dan atur kombinasi ISO, Shutter, serta Aperture sampai muncul status Balanced Exposure.',
      },
      {
        id: 'p-c2',
        chapterId: 'photo-c',
        chapterTitle: 'C. Exposure Triangle',
        title: 'Exposure: Underexposure, Balanced & Overexposure',
        summary:
          'Underexposure membuat foto terlalu gelap hingga detail bayangan hilang; Overexposure membuat area terang berubah putih polos; Balanced Exposure menjaga detail keduanya.',
        visualType: 'exposure-levels',
        steps: [
          'Periksa layar sebelum memotret: pastikan wajah subjek tidak terlalu gelap dan langit/lampu tidak silau putih polos.',
          'Jika terlalu gelap (Underexposure), pindahkan subjek mendekati cahaya alami atau geser slider EV ke atas.',
          'Jika terlalu terang (Overexposure), geser slider EV ke bawah dan aktifkan HDR.',
        ],
        mistakes: [
          'Membiarkan wajah gelap total karena memotret di depan jendela yang sangat terang tanpa mengatur eksposur.',
        ],
        tips: [
          'Detail yang sedikit gelap masih bisa diselamatkan saat editing, tetapi area putih terbakar (overexposed) tidak bisa dikembalikan.',
        ],
        miniChallenge: 'Ambil 1 foto objek di dekat jendela, ketuk area terang lalu ketuk area gelap dan bandingkan hasil eksposurnya.',
      },
    ],
  },
  {
    id: 'photo-d',
    code: 'D',
    title: 'Lighting',
    subtitle: 'Natural vs Artificial, arah cahaya (Front, Side, Back), Soft vs Hard, dan Golden Hour.',
    lessons: [
      {
        id: 'p-d1',
        chapterId: 'photo-d',
        chapterTitle: 'D. Lighting',
        title: 'Natural Light, Artificial Light & Golden Hour',
        summary:
          'Natural Light berasal dari matahari/jendela (warna alami dan gratis), sedangkan Artificial Light berasal dari lampu ruangan, ring light, atau LED. Golden Hour (pagi & sore) memberi cahaya keemasan paling lembut.',
        visualType: 'lighting-natural-golden',
        imageUrl: GENERATED_IMAGES.umkmProduct,
        steps: [
          'Prioritaskan cahaya alami dari jendela besar saat memotret produk UMKM atau makanan di dalam ruangan.',
          'Matikan lampu ruangan berwarna kuning bila sudah memakai cahaya jendela agar warna tidak belang.',
          'Untuk pemotretan luar ruangan, manfaatkan Golden Hour pukul 06.00–08.00 atau 16.00–17.30.',
        ],
        mistakes: [
          'Memotret di luar ruangan pukul 12.00 siang tanpa teduhan sehingga bayangan wajah sangat keras.',
          'Mencampur lampu neon putih dengan lampu bohlam kuning di satu bingkai.',
        ],
        tips: [
          'Jika ruangan kurang terang, pindahkan meja produk mendekati pintu atau jendela daripada menyalakan flash HP.',
        ],
        miniChallenge: 'Foto 1 produk di tengah ruangan lalu foto ulang di samping jendela dan bandingkan kejernihannya.',
      },
      {
        id: 'p-d2',
        chapterId: 'photo-d',
        chapterTitle: 'D. Lighting',
        title: 'Arah & Kualitas Cahaya: Front, Side, Back, Soft & Hard',
        summary:
          'Front Light menerangi merata, Side Light membentuk tekstur dan dimensi, Back Light menciptakan siluet/rim light. Soft Light berbayangan halus, sedangkan Hard Light berbayangan tegas.',
        visualType: 'lighting-directions',
        steps: [
          'Gunakan Front Light untuk wajah cerah dan minim bayangan di bawah mata.',
          'Gunakan Side Light 45° dari samping untuk foto makanan, batik, dan potret berdimensi.',
          'Gunakan tirai putih tipis atau kertas kalkir untuk melembutkan cahaya matahari keras (Hard -> Soft Light).',
        ],
        mistakes: [
          'Memposisikan subjek membelakangi jendela terang tanpa reflektor sehingga wajah berubah hitam (siluet tak disengaja).',
        ],
        tips: [
          'Gunakan kertas karton putih atau styrofoam di sisi berlawanan jendela untuk memantulkan cahaya ke area bayangan.',
        ],
        miniChallenge: 'Buka Lighting Simulator dan bandingkan efek Front Light, Side Light, dan Back Light pada subjek yang sama.',
      },
    ],
  },
  {
    id: 'photo-e',
    code: 'E',
    title: 'Composition',
    subtitle: 'Rule of Thirds, Leading Lines, Symmetry, Framing, Negative Space, Depth, Pattern, Center.',
    lessons: [
      {
        id: 'p-e1',
        chapterId: 'photo-e',
        chapterTitle: 'E. Composition',
        title: 'Rule of Thirds, Center Composition & Symmetry',
        summary:
          'Rule of Thirds membagi bingkai menjadi 9 kotak dan menempatkan subjek di titik potong. Center Composition menempatkan subjek tepat di tengah untuk kesan tegas, sementara Symmetry menyeimbangkan sisi kiri-kanan.',
        visualType: 'rule-of-thirds',
        steps: [
          'Aktifkan Grid 3×3 di layar kamera.',
          'Letakkan mata subjek atau objek kunci di salah satu dari 4 titik persimpangan garis untuk Rule of Thirds.',
          'Pilih Center atau Symmetry saat memotret gerbang, koridor, produk tunggal, atau foto barisan kelompok.',
        ],
        mistakes: [
          'Menempatkan garis cakrawala miring atau memotong kepala di tepi atas.',
          'Menaruh subjek terlalu mepet pinggir bingkai tanpa ruang bernapas.',
        ],
        tips: [
          'Aturan komposisi adalah panduan awal—kuasai Rule of Thirds dulu sebelum bereksperimen lebih bebas.',
        ],
        miniChallenge: 'Ambil 1 foto dengan Rule of Thirds dan 1 foto dengan Center Composition pada objek berbeda.',
      },
      {
        id: 'p-e2',
        chapterId: 'photo-e',
        chapterTitle: 'E. Composition',
        title: 'Leading Lines, Framing & Depth',
        summary:
          'Leading Lines memanfaatkan garis nyata (jalan, meja, barisan kursi) untuk menuntun mata ke subjek. Framing membingkai subjek melalui pintu/jendela/dedaunan, dan Depth menciptakan rasa tiga dimensi.',
        visualType: 'leading-lines',
        steps: [
          'Cari garis alami seperti tepi meja pelatihan, pagar, atau lorong yang mengarah ke subjek utama.',
          'Sisipkan objek depan (foreground) seperti daun atau bingkai pintu untuk menciptakan kedalaman (Depth).',
          'Pastikan fokus tetap terkunci pada subjek utama, bukan pada bingkai depannya.',
        ],
        mistakes: [
          'Objek foreground terlalu besar hingga menutupi subjek utama.',
        ],
        tips: [
          'Merendahkan posisi kamera sedikit sering membuat garis lantai/meja tampak lebih kuat mengarah ke subjek.',
        ],
        miniChallenge: 'Cari garis alami di ruangan/halaman dan arahkan ke seorang teman atau objek sebagai subjek utama.',
      },
      {
        id: 'p-e3',
        chapterId: 'photo-e',
        chapterTitle: 'E. Composition',
        title: 'Negative Space & Pattern',
        summary:
          'Negative Space memberi ruang kosong bersih di sekitar subjek agar terasa tenang dan mudah diberi teks promosi. Pattern memanfaatkan pengulangan bentuk atau warna yang memikat mata.',
        visualType: 'negative-space',
        steps: [
          'Sisakan area dinding polos, meja kayu, atau langit bersih di satu sisi bingkai untuk Negative Space.',
          'Saat memotret barisan kursi, tumpukan kue, atau motif batik, rapatkan bingkai untuk menonjolkan Pattern.',
          'Tambahkan satu elemen pembeda warna di tengah pola berulang untuk titik fokus menarik.',
        ],
        mistakes: [
          'Memenuhi seluruh bingkai dengan terlalu banyak benda sehingga mata bingung melihat ke mana.',
        ],
        tips: [
          'Foto dengan Negative Space sangat disukai desainer poster dan admin media sosial karena teks mudah ditempatkan.',
        ],
        miniChallenge: 'Potret 1 benda kecil di atas permukaan polos dengan ruang kosong minimal 60% bingkai.',
      },
    ],
  },
  {
    id: 'photo-f',
    code: 'F',
    title: 'Camera Angle',
    subtitle: 'Eye Level, High Angle, Low Angle, Bird Eye View, dan Frog Eye View.',
    lessons: [
      {
        id: 'p-f1',
        chapterId: 'photo-f',
        chapterTitle: 'F. Camera Angle',
        title: 'Eye Level, High Angle & Low Angle',
        summary:
          'Sudut kamera memengaruhi rasa psikologis foto: Eye Level terasa setara dan natural, High Angle merangkum area luas & cocok untuk makanan/kelompok, Low Angle memberi kesan megah dan heroik.',
        visualType: 'camera-angles',
        steps: [
          'Sejajarkan lensa dengan tinggi mata subjek (berjongkok bila memotret anak-anak atau produk pendek) untuk Eye Level.',
          'Angkat kamera sedikit lebih tinggi (30°–45°) untuk High Angle pada hidangan meja atau suasana kelas.',
          'Turunkan ponsel lebih rendah dari subjek dan arahkan sedikit ke atas untuk Low Angle pada gedung atau tokoh.',
        ],
        mistakes: [
          'Selalu memotret dari posisi berdiri kaku untuk semua objek (membuat foto terlihat monoton).',
          'Memotret wajah dengan Low Angle terlalu dekat hingga dagu tampak terlalu dominan.',
        ],
        tips: [
          'Biasakan bergerak: berjongkok, miring, atau sedikit naik agar mendapat sudut paling bercerita.',
        ],
        miniChallenge: 'Potret 1 subjek yang sama dari 3 sudut: Eye Level, High Angle, dan Low Angle.',
      },
      {
        id: 'p-f2',
        chapterId: 'photo-f',
        chapterTitle: 'F. Camera Angle',
        title: 'Bird Eye View & Frog Eye View',
        summary:
          'Bird Eye View (90° tepat dari atas / flat lay) ideal untuk menata aneka makanan, alat tulis, atau produk katalog. Frog Eye View (hampir menyentuh tanah/meja) menciptakan perspektif dramatis yang tidak biasa.',
        visualType: 'bird-frog-angle',
        steps: [
          'Untuk Bird Eye / Flat Lay, sejajarkan layar HP benar-benar datar dengan meja agar tidak miring.',
          'Untuk Frog Eye View, balik HP sehingga posisi lensa berada di bagian paling bawah mendekati permukaan lantai/meja.',
          'Pastikan sumber cahaya tidak terhalang tubuh Anda saat memotret dari atas.',
        ],
        mistakes: [
          'Bayangan kepala atau HP masuk ke tengah foto flat lay.',
        ],
        tips: [
          'Membalik posisi smartphone (lensa di bawah) adalah trik cepat profesional untuk mendapatkan Frog Eye View yang dramatis.',
        ],
        miniChallenge: 'Coba 1 foto Flat Lay (90° dari atas) di atas meja kerja atau meja makan Anda.',
      },
    ],
  },
  {
    id: 'photo-g',
    code: 'G',
    title: 'Photography Applications',
    subtitle: 'Penerapan nyata: Portrait, Human Interest, Event, Product, Food, Detail, dan Group.',
    lessons: [
      {
        id: 'p-g1',
        chapterId: 'photo-g',
        chapterTitle: 'G. Photography Applications',
        title: 'Portrait, Human Interest & Group Photography',
        summary:
          'Portrait menonjolkan karakter seseorang, Human Interest merekam emosi dan aktivitas alami tanpa pose kaku, sedangkan Group Photography menjaga kerapian barisan dan kebersamaan komunitas.',
        visualType: 'portrait-human',
        imageUrl: GENERATED_IMAGES.portraitCommunity,
        steps: [
          'Ajak subjek mengobrol santai agar ekspresi wajah tulus dan tidak tegang.',
          'Untuk Human Interest, tunggu momen spontan seperti tawa, tangan sedang berkarya, atau tatapan antusias.',
          'Untuk Foto Kelompok, atur barisan bertingkat (depan duduk, belakang mengisi celah) dan ambil minimal 3 jepretan beruntun.',
        ],
        mistakes: [
          'Memaksa semua foto kegiatan selalu berpose kaku melihat kamera.',
          'Mengunggah foto anak atau momen sensitif tanpa persetujuan.',
        ],
        tips: [
          'Pada kegiatan organisasi seperti PAC Fatayat NU Waru, kombinasikan foto formal kelompok dengan foto candid interaksi peserta.',
        ],
        miniChallenge: 'Tangkap 1 momen human interest candid yang menggambarkan semangat belajar atau kebersamaan.',
      },
      {
        id: 'p-g2',
        chapterId: 'photo-g',
        chapterTitle: 'G. Photography Applications',
        title: 'Event, Product, Food & Detail Photography',
        summary:
          'Event merangkum alur acara, Product & Food membangun minat beli UMKM lewat cahaya bersih dan warna segar, sementara Detail Photography mengunci tekstur kecil yang memperkuat cerita.',
        visualType: 'product-food-detail',
        imageUrl: GENERATED_IMAGES.foodPhotography,
        steps: [
          'Saat Event: pastikan punya foto luas ruangan, pembicara, reaksi peserta, dan detail atribut kegiatan.',
          'Saat Product & Food: gunakan cahaya jendela menyamping, alas rapi, dan sudut 45° atau Eye Level.',
          'Saat Detail Shot: dekati tekstur (jahitan batik, taburan bumbu, catatan tangan) tanpa memakai digital zoom berlebihan.',
        ],
        mistakes: [
          'Mengabaikan foto detail padahal foto detail membuat kolase media sosial jauh lebih estetik.',
        ],
        tips: [
          'Simpan properti sederhana seperti kain polos, alas kayu, atau daun segar untuk langsung meningkatkan kelas foto UMKM.',
        ],
        miniChallenge: 'Buat 3 foto berurutan dari 1 topik: 1 Wide suasana, 1 Medium objek/produk, dan 1 Close Up detail.',
      },
    ],
  },
];

export const ALL_PHOTOGRAPHY_LESSONS = PHOTOGRAPHY_CHAPTERS.flatMap((c) => c.lessons);
