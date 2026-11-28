import type { GuideChapter } from '../types';
import { GENERATED_IMAGES } from './assets';

export const VIDEOGRAPHY_CHAPTERS: GuideChapter[] = [
  {
    id: 'video-a',
    code: 'A',
    title: 'Video Production Workflow',
    subtitle: 'Tahapan terstruktur: Pre-production, Production, dan Post-production.',
    lessons: [
      {
        id: 'v-a1',
        chapterId: 'video-a',
        chapterTitle: 'A. Video Production Workflow',
        title: 'Pre-production, Production & Post-production',
        summary:
          'Video yang rapi selalu dimulai dari perencanaan (Pre-production: ide, shot list, storyboard), lalu eksekusi rekaman (Production), dan penyuntingan akhir (Post-production).',
        visualType: 'video-workflow',
        steps: [
          'Pre-production: Tentukan tujuan, target audiens, durasi (misal 30 detik), daftar shot, dan bagi peran tim.',
          'Production: Cek baterai, ruang memori, kebersihan lensa, cahaya, dan tes audio sebelum merekam.',
          'Post-production: Pilih klip terbaik, potong bagian kosong, tambahkan teks/subtitle, musik, dan ekspor.',
        ],
        mistakes: [
          'Langsung merekam acak tanpa rencana sehingga bingung menyambung klip saat editing.',
          'Lupa mengecek sisa penyimpanan HP sebelum acara dimulai.',
        ],
        tips: [
          'Gunakan modul Content Idea, Shot List, dan Storyboard di aplikasi ini untuk memangkas waktu syuting hingga separuhnya.',
        ],
        miniChallenge: 'Tulis 3 poin singkat rencana video 30 detik: Pembuka, Isi, dan Penutup.',
      },
    ],
  },
  {
    id: 'video-b',
    code: 'B',
    title: 'Camera Settings',
    subtitle: 'Resolution, Frame Rate, Aspect Ratio (Landscape vs Portrait), dan Stabilization.',
    lessons: [
      {
        id: 'v-b1',
        chapterId: 'video-b',
        chapterTitle: 'B. Camera Settings',
        title: 'Resolusi, Frame Rate, Aspect Ratio & Stabilisasi',
        summary:
          'Standar aman konten media sosial smartphone adalah 1080p pada 30 fps. Gunakan Portrait (9:16) untuk Reels/TikTok/Shorts dan Landscape (16:9) untuk YouTube atau layar proyektor.',
        visualType: 'video-settings',
        steps: [
          'Atur resolusi ke Full HD 1080p dan frame rate 30 fps (gunakan 60 fps hanya bila ingin efek gerak lambat / slow motion).',
          'Konsisten pada satu orientasi sejak awal: tegak 9:16 untuk vertikal atau mendatar 16:9 untuk layar lebar.',
          'Aktifkan fitur Video Stabilization bawaan HP, pegang dengan dua tangan, dan tekuk lutut ringan saat melangkah.',
        ],
        mistakes: [
          'Mencampur klip vertikal dan horizontal dalam satu video sehingga muncul tepi hitam besar.',
          'Memakai 4K untuk latihan pendek padahal memori HP hampir penuh.',
        ],
        tips: [
          'Aktifkan mode Jangan Ganggu (Do Not Disturb) sebelum merekam agar notifikasi tidak memutus rekaman atau masuk ke audio.',
        ],
        miniChallenge: 'Periksa pengaturan kamera video HP Anda sekarang dan pastikan sudah siap di 1080p 30 fps.',
      },
    ],
  },
  {
    id: 'video-c',
    code: 'C',
    title: 'Shot Size',
    subtitle: 'ELS, LS, FS, MLS, MS, MCU, CU, ECU, dan Over the Shoulder Shot (OTS).',
    lessons: [
      {
        id: 'v-c1',
        chapterId: 'video-c',
        chapterTitle: 'C. Shot Size',
        title: 'Extreme Long Shot, Long Shot, Full Shot & Medium Long Shot',
        summary:
          'Kelompok shot lebar berfungsi memperkenalkan lokasi, skala acara, dan bahasa tubuh menyeluruh subjek sebelum membawa penonton masuk lebih dekat.',
        visualType: 'shot-sizes-wide',
        imageUrl: GENERATED_IMAGES.eventDocumentary,
        steps: [
          'Extreme Long Shot (ELS): Menampilkan lingkungan sangat luas (gedung, halaman, suasana menyeluruh).',
          'Long Shot (LS) & Full Shot (FS): Menampilkan subjek utuh dari kepala hingga ujung kaki beserta konteks ruangnya.',
          'Medium Long Shot (MLS / 3/4 Shot): Memotong sekitar lutut—ideal saat subjek berbicara sambil bergerak.',
        ],
        mistakes: [
          'Membuat seluruh video hanya dengan Wide Shot dari jauh sehingga penonton tidak merasa dekat dengan cerita.',
        ],
        tips: [
          'Gunakan Long/Wide Shot selama 3–4 detik di awal video sebagai Establishing Shot agar penonton paham lokasi kegiatan.',
        ],
        miniChallenge: 'Buka Shot Size Simulator untuk membandingkan perbedaan bingkai Wide Shot dan Full Shot.',
      },
      {
        id: 'v-c2',
        chapterId: 'video-c',
        chapterTitle: 'C. Shot Size',
        title: 'Medium Shot, MCU, Close Up, ECU & Over the Shoulder (OTS)',
        summary:
          'Kelompok shot dekat membangun kedekatan emosi dan ketajaman detail: MS (pinggang ke atas), MCU (dada ke atas), CU (wajah/objek), ECU (detail mikro), dan OTS (dari balik bahu lawan bicara).',
        visualType: 'shot-sizes-close',
        steps: [
          'Medium Shot (MS) & Medium Close Up (MCU): Pilihan utama untuk wawancara, testimoni, dan narasumber berbicara.',
          'Close Up (CU) & Extreme Close Up (ECU): Menonjolkan ekspresi haru, tangan menulis, kemasan produk, atau uap masakan.',
          'Over the Shoulder (OTS): Letakkan bahu orang pertama di tepi bingkai untuk menggambarkan percakapan atau diskusi dua arah.',
        ],
        mistakes: [
          'Memotong bingkai tepat di leher atau persendian pergelangan (terlihat kurang nyaman di mata).',
        ],
        tips: [
          'Rumus praktis video 30 detik yang hidup: gabungkan minimal 1 Wide + 2 Medium + 2 Close Up!',
        ],
        miniChallenge: 'Rekam 3 klip pendek 4 detik untuk 1 aktivitas: Medium Shot, Close Up tangan, dan Over the Shoulder.',
      },
    ],
  },
  {
    id: 'video-d',
    code: 'D',
    title: 'Camera Angle',
    subtitle: 'Eye Level, Low Angle, High Angle, Bird Eye View, dan Frog Eye View dalam video.',
    lessons: [
      {
        id: 'v-d1',
        chapterId: 'video-d',
        chapterTitle: 'D. Camera Angle',
        title: 'Memilih Sudut Kamera Video yang Tepat',
        summary:
          'Dalam videografi, sudut kamera memberi makna emosional: Eye Level membangun kepercayaan wawancara, Low Angle memberi kesan berwibawa, High Angle & Bird Eye menjelaskan proses kerja, dan Frog Eye memberi pembuka dramatis.',
        visualType: 'camera-angles',
        steps: [
          'Gunakan Eye Level sebagai sudut utama untuk testimoni dan percakapan.',
          'Gunakan High Angle atau Bird Eye View untuk video tutorial memasak, kerajinan, atau mencatat.',
          'Sisipkan 1 klip Low Angle atau Frog Eye View pada pembuka lokasi atau langkah kaki untuk variasi sinematik.',
        ],
        mistakes: [
          'Merekam narasumber dari sudut terlalu rendah atau terlalu tinggi saat wawancara formal.',
        ],
        tips: [
          'Perubahan sudut kamera antar-klip membuat potongan editing terasa halus tanpa perlu banyak efek transisi.',
        ],
        miniChallenge: 'Rekam 1 objek produk dengan Eye Level lalu sambung dengan High Angle 45°.',
      },
    ],
  },
  {
    id: 'video-e',
    code: 'E',
    title: 'Camera Movement',
    subtitle: 'Static, Panning, Tilting, Push In, Pull Out, Tracking, Follow Shot, dan Arc.',
    lessons: [
      {
        id: 'v-e1',
        chapterId: 'video-e',
        chapterTitle: 'E. Camera Movement',
        title: 'Static, Panning, Tilting, Push In & Pull Out',
        summary:
          'Gerakan kamera harus punya tujuan, bukan sekadar bergoyang. Static Shot paling aman dan rapi; Panning menoleh kiri-kanan; Tilting mendongak/menunduk; Push In mendekat untuk fokus emosi; Pull Out menjauh untuk penutup.',
        visualType: 'camera-movement-basic',
        steps: [
          'Mulai dan akhiri setiap gerakan dengan diam stabil selama 2 detik.',
          'Untuk Panning, putar pinggang perlahan—bukan pergelangan tangan—agar gerak horizontal mulus.',
          'Untuk Push In / Pull Out, pindahkan berat badan dari kaki belakang ke kaki depan secara perlahan.',
        ],
        mistakes: [
          'Menggerakkan kamera terlalu cepat (panning kilat) sehingga penonton pusing dan gambar kabur.',
          'Menggerakkan kamera bolak-balik kiri-kanan tanpa berhenti dalam satu klip.',
        ],
        tips: [
          'Latih seluruh gerakan di Camera Movement Simulator untuk melihat ritme kecepatan ideal.',
        ],
        miniChallenge: 'Rekam 1 klip Panning lambat 5 detik dengan 2 detik diam di awal dan akhir.',
      },
      {
        id: 'v-e2',
        chapterId: 'video-e',
        chapterTitle: 'E. Camera Movement',
        title: 'Tracking, Follow Shot & Arc',
        summary:
          'Tracking bergerak menyamping sejajar subjek, Follow Shot mengikuti subjek berjalan dari belakang/samping, dan Arc mengitari subjek secara melingkar—sangat menawan untuk produk UMKM.',
        visualType: 'camera-movement-dynamic',
        steps: [
          'Gunakan langkah halus "ninja walk" (tumit ke ujung kaki, lutut sedikit ditekuk) saat Tracking atau Follow Shot.',
          'Untuk Arc, kunci pandangan lensa tepat pada pusat produk lalu melangkah menyamping melingkar perlahan.',
          'Jika sulit stabil, pilih lensa 1× (jangan zoom) karena sudut lebih lebar menyamarkan getaran.',
        ],
        mistakes: [
          'Berjalan tegak menghentak sehingga rekaman naik-turun kasar.',
        ],
        tips: [
          'Gerakan Arc pendek selama 4 detik di depan produk UMKM langsung memberi kesan iklan profesional.',
        ],
        miniChallenge: 'Praktikkan gerakan Arc 90° mengelilingi cangkir atau produk di meja dengan kecepatan stabil.',
      },
    ],
  },
  {
    id: 'video-f',
    code: 'F',
    title: 'Framing',
    subtitle: 'Headroom, Nose Room, Walking Room, Rule of Thirds, dan Depth Composition.',
    lessons: [
      {
        id: 'v-f1',
        chapterId: 'video-f',
        chapterTitle: 'F. Framing',
        title: 'Headroom, Nose Room, Walking Room & Depth',
        summary:
          'Headroom adalah ruang di atas kepala; Nose Room (Lead Room) adalah ruang kosong di arah pandangan wajah; Walking Room adalah ruang di depan arah langkah subjek agar gerak tidak terasa menabrak tepi layar.',
        visualType: 'video-framing',
        steps: [
          'Sisakan Headroom pas (sekitar 10–15% di atas kepala)—jangan terlalu luas hingga kepala di bawah, dan jangan sampai ubun-ubun terpotong.',
          'Jika narasumber menghadap ke kanan, tempatkan tubuhnya di garis 1/3 kiri agar Nose Room lega di sisi kanan.',
          'Beri Walking Room di depan subjek berjalan dan hadirkan latar depan/belakang terpisah untuk Depth Composition.',
        ],
        mistakes: [
          'Wajah narasumber menghadap ke kanan namun diletakkan mepet tepi kanan (terasa sempit menabrak dinding bingkai).',
        ],
        tips: [
          'Aktifkan overlay Headroom Guide pada modul Camera Assistant saat melatih wawancara.',
        ],
        miniChallenge: 'Buka Camera Assistant, pilih overlay Headroom Guide, dan latih posisi wajah pada garis bantu.',
      },
    ],
  },
  {
    id: 'video-g',
    code: 'G',
    title: 'Audio Recording',
    subtitle: 'Internal mic, external mic, pemilihan lokasi, mengurangi noise, dan tes audio.',
    lessons: [
      {
        id: 'v-g1',
        chapterId: 'video-g',
        chapterTitle: 'G. Audio Recording',
        title: 'Rekaman Audio Jernih dengan Smartphone',
        summary:
          'Penonton lebih mudah memaafkan video biasa dengan audio jernih daripada video indah dengan suara bergema atau berisik. Jarak mikrofon ke mulut adalah faktor paling menentukan.',
        visualType: 'audio-recording',
        steps: [
          'Internal Microphone: Dekatkan HP (maksimal 60–80 cm) dan pastikan jari tidak menutupi lubang mic di sisi bawah/atas HP.',
          'External Microphone: Gunakan clip-on mic / wireless mic bila merekam di luar ruangan atau acara ramai.',
          'Pemilihan lokasi & kurangi noise: Matikan kipas angin/AC yang berderu, jauhkan dari jalan raya, pilih ruang dengan tirai/karpet agar tidak bergema.',
          'Selalu lakukan Tes Audio 5 detik dan dengarkan ulang memakai earphone sebelum rekaman inti.',
        ],
        mistakes: [
          'Merekam wawancara dari jarak 3 meter memakai mic bawaan HP di aula bergema.',
          'Baru menyadari suara tidak terekam setelah acara selesai.',
        ],
        tips: [
          'Jika lokasi sangat bising, rekam klip visual saja (B-roll) lalu isi narasi (Voice Over) di ruangan tenang setelah acara.',
        ],
        miniChallenge: 'Rekam suara 5 detik dari jarak 30 cm dan 2 meter lalu dengarkan perbedaan kejernihannya.',
      },
    ],
  },
  {
    id: 'video-h',
    code: 'H',
    title: 'Basic Editing',
    subtitle: 'Import, Trim, Split, Transition, Text, Subtitle, Music, Color Correction, dan Export.',
    lessons: [
      {
        id: 'v-h1',
        chapterId: 'video-h',
        chapterTitle: 'H. Basic Editing',
        title: 'Alur Dasar Editing Video di Smartphone',
        summary:
          'Editing merangkai klip mentah menjadi cerita mengalir: Import bahan, Trim ujung goyang, Split bagian tak perlu, beri transisi sederhana, teks/subtitle terbaca, musik seimbang, koreksi warna halus, lalu Export.',
        visualType: 'video-editing',
        steps: [
          'Import & urutkan klip sesuai alur Opening -> Isi -> Closing.',
          'Trim & Split: Potong bagian awal/akhir yang masih goyang atau jeda berbicara terlalu panjang.',
          'Transition: Gunakan potongan langsung (Hard Cut) untuk 90% video dan transisi halus (Cross Dissolve) hanya saat berpindah suasana.',
          'Text, Subtitle & Music: Tambahkan judul pembuka dan subtitle jelas; kecilkan volume musik ke 10–20% saat ada suara orang berbicara.',
          'Color Correction & Export: Samakan kecerahan antar-klip, lalu ekspor di 1080p 30 fps.',
        ],
        mistakes: [
          'Musik latar terlalu keras hingga menenggelamkan suara narasumber.',
          'Memakai efek transisi berputar/berkedip berlebihan di setiap potongan klip.',
          'Teks terlalu kecil atau tertutup ikon tombol Reels/TikTok di tepi layar.',
        ],
        tips: [
          'Sisakan area aman (safe zone) di bagian bawah dan sisi kanan layar vertikal 9:16 agar teks tidak tertutup caption aplikasi sosial media.',
        ],
        miniChallenge: 'Susun minimal 5 klip pendek berdurasi 3–6 detik dan potong 1 detik goyang di setiap awal klip.',
      },
    ],
  },
  {
    id: 'video-i',
    code: 'I',
    title: 'Visual Storytelling',
    subtitle: 'Hook, Main Content, Closing, dan Call to Action yang menggugah.',
    lessons: [
      {
        id: 'v-i1',
        chapterId: 'video-i',
        chapterTitle: 'I. Visual Storytelling',
        title: 'Struktur Cerita: Hook, Main Content, Closing & CTA',
        summary:
          'Video 30 detik yang kuat selalu memiliki 4 bagian: Hook (3 detik pemikat perhatian), Main Content (inti cerita/manfaat), Closing (kesimpulan emosional), dan Call to Action (ajakan langkah berikutnya).',
        visualType: 'visual-storytelling',
        steps: [
          'Hook (0–3 detik): Buka dengan visual aksi terkuat, ekspresi hangat, atau pertanyaan singkat yang relevan.',
          'Main Content (4–22 detik): Tampilkan bukti nyata melalui variasi Wide, Medium, dan Close Up secara mengalir.',
          'Closing (23–27 detik): Tunjukkan hasil akhir, senyum kebersamaan, atau rangkuman pesan utama.',
          'Call to Action (28–30 detik): Beri 1 ajakan jelas (simpan, bagikan, ikuti kegiatan, atau hubungi kontak UMKM).',
        ],
        mistakes: [
          'Memulai video dengan logo lambat selama 5 detik sehingga penonton keburu melewati video.',
          'Mengakhiri video mendadak tanpa pesan penutup atau identitas pembuat.',
        ],
        tips: [
          'Pikirkan 1 kalimat utama yang ingin diingat penonton setelah menonton video Anda, lalu bangun semua klip mendukung kalimat itu.',
        ],
        miniChallenge: 'Buka Storyboard Maker, pilih template Video Reels 30 Detik, dan rancang 5 adegan cerita Anda.',
      },
    ],
  },
];

export const ALL_VIDEOGRAPHY_LESSONS = VIDEOGRAPHY_CHAPTERS.flatMap((c) => c.lessons);
