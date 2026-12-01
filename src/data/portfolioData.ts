export type WorkCategory = 'semua' | 'film' | 'lagu' | 'teater';

export interface WorkItem {
  id: string;
  index: string;
  category: Exclude<WorkCategory, 'semua'>;
  categoryLabel: string;
  title: string;
  year: string;
  durationOrFormat: string;
  role: string;
  summary: string;
  directorNote: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  audioTrackId?: 'biru-dongker' | 'surat-perangko';
  lyricsExcerpt?: string[];
  credits: { label: string; value: string }[];
  motifVariant?: 'cinema-slate' | 'vinyl-wave' | 'stage-blueprint';
}

export interface SkillDiscipline {
  id: 'menulis-lagu' | 'menggambar' | 'menyutradarai-film';
  index: string;
  title: string;
  tagline: string;
  description: string;
  methods: string[];
  tools: string;
  experimentalNote: string;
  image: string;
  imageAlt: string;
}

export const PROFILE = {
  name: 'Surya Ramadan',
  program: 'Humas dan Komunikasi Digital',
  university: 'Universitas Negeri Jakarta (UNJ)',
  location: 'Jakarta, Indonesia',
  email: 'suryatandaseru@gmail.com',
  instagramHandle: 'suryatandaseruuu',
  instagramUrl: 'https://instagram.com/suryatandaseruuu',
  linkedinLabel: 'Surya Ramadan',
  linkedinUrl: 'https://www.linkedin.com/in/surya-ramadan',
  portraitImage: '/src/assets/images/hero_surya_portrait_1796142328555.jpg',
  drawingImage: '/src/assets/images/work_drawing_artwork_1796142329491.jpg',
};

export const SKILLS: SkillDiscipline[] = [
  {
    id: 'menyutradarai-film',
    index: '01',
    title: 'Menyutradarai Film',
    tagline: 'Menerjemahkan naskah dan emosi menjadi bahasa gambar yang berdenyut.',
    description:
      'Merancang ritme penyuntingan, blocking pemain, dan atmosfer pencahayaan untuk film pendek naratif maupun eksperimental. Setiap adegan dibangun seperti kalimat yang utuh—memadukan sudut pandang komunikasi visual dengan kepekaan ruang kota.',
    methods: ['Penyutradaraan Naratif', 'Blocking & Pengarahan Aktor', 'Komposisi Sinematografi', 'Ritme Penyuntingan'],
    tools: 'Shot List · Floor Plan · Lookbook Warna Biru Dongker',
    experimentalNote:
      'Pendekatan kamera statis yang berdialog dengan suara ambien kota dan jeda sunyi antardialog.',
    image: '/src/assets/images/work_short_film_still_1796142328851.jpg',
    imageAlt: 'Cuplikan adegan film pendek malam di gang Jakarta dengan nuansa biru dongker dan cahaya lampu hangat',
  },
  {
    id: 'menulis-lagu',
    index: '02',
    title: 'Menulis Lagu',
    tagline: 'Merangkai lirik keseharian dan progresi akor menjadi catatan suara yang intim.',
    description:
      'Menulis lirik berbahasa Indonesia yang puitis namun tetap membumi, ditemani petikan gitar akustik dan aransemen demo rumahan. Bagi saya, lagu adalah arsip ingatan paling ringkas tentang percakapan yang tak sempat terucap.',
    methods: ['Penulisan Lirik Naratif', 'Komposisi Melodi Akustik', 'Progresi Akor Emosional', 'Produksi Demo Kamar'],
    tools: 'Gitar Akustik · Catatan Lirik · Rekaman Kaset & DAW',
    experimentalNote:
      'Menggabungkan struktur balada folk dengan rekaman suara ruang kelas, langkah kaki, dan hujan.',
    image: '/src/assets/images/work_songwriting_sketch_1796142328962.jpg',
    imageAlt: 'Buku catatan lirik tulisan tangan di sebelah gitar akustik dan kaset demo di atas meja biru tua',
  },
  {
    id: 'menggambar',
    index: '03',
    title: 'Menggambar',
    tagline: 'Menangkap gestur ruang dan karakter sebelum menjadi panggung atau frame film.',
    description:
      'Sketsa tinta, arang, dan papan cerita (storyboard) menjadi ruang laboratorium paling awal sebelum kamera menyala atau pentas dimulai. Garis-garis perspektif membantu saya memetakan jarak emosi antarkarakter di dalam ruang.',
    methods: ['Sketsa Tinta & Arang', 'Storyboard Produksi Film', 'Studi Perspektif Ruang', 'Ilustrasi Editorial'],
    tools: 'Pena Nib · Tinta Biru Dongker · Kertas Katun · Arang',
    experimentalNote:
      'Eksplorasi garis arsitektural yang berlapis untuk membayangkan panggung teater dan tata cahaya.',
    image: '/src/assets/images/work_drawing_artwork_1796142329491.jpg',
    imageAlt: 'Buku sketsa berisi gambar perspektif arsitektur dan figur manusia dengan tinta biru dongker',
  },
];

export const WORKS: WorkItem[] = [
  {
    id: 'hujan-gang-kelapa',
    index: '01',
    category: 'film',
    categoryLabel: 'Film Pendek',
    title: 'Hujan di Gang Kelapa',
    year: '2025',
    durationOrFormat: '14 Menit · Fiksi',
    role: 'Sutradara & Penulis Naskah',
    summary:
      'Sepulang latihan teater di Jakarta Timur, seorang mahasiswa merekam suara gang sempit setelah hujan demi menemukan kembali percakapan terakhir dengan kakaknya.',
    directorNote:
      'Difilmkan dengan pendekatan cahaya alami senja dan palet biru dongker untuk menjaga jarak intim antara kamera dan kesunyian kota.',
    image: '/src/assets/images/work_short_film_still_1796142328851.jpg',
    imageAlt: 'Adegan film pendek Hujan di Gang Kelapa memperlihatkan siluet di gang basah senja hari',
    featured: true,
    credits: [
      { label: 'Format', value: 'Film Pendek Fiksi (16:9)' },
      { label: 'Peran', value: 'Sutradara, Penulis Naskah' },
      { label: 'Produksi', value: 'Kolektif Ruang Tujuh Jakarta' },
      { label: 'Status', value: 'Pemutaran Komunitas & Festival Kampus' },
    ],
  },
  {
    id: 'biru-dongker-lampu-taman',
    index: '02',
    category: 'lagu',
    categoryLabel: 'Lagu',
    title: 'Biru Dongker & Lampu Taman',
    year: '2025',
    durationOrFormat: '03:42 · Demo Akustik',
    role: 'Penulis Lagu, Gitar & Vokal',
    summary:
      'Lagu folk akustik tentang pulang malam menyusuri jalanan Rawamangun, memandang langit biru gelap yang memeluk lampu-lampu taman yang mulai redup.',
    directorNote:
      'Direkam satu kali ambil (one-take) pada pukul sebelas malam menggunakan mikrofon kondensor tunggal agar napas ruangan ikut terekam.',
    image: '/src/assets/images/work_songwriting_sketch_1796142328962.jpg',
    imageAlt: 'Catatan lirik lagu Biru Dongker & Lampu Taman bersama gitar akustik',
    audioTrackId: 'biru-dongker',
    lyricsExcerpt: [
      'Langit melipat warna biru dongker di atas halte,',
      'kita masih menghitung langkah di sela gerimis yang reda,',
      'dan lampu taman menyimpan sisa percakapan kita.',
    ],
    credits: [
      { label: 'Format', value: 'Demo Akustik & Lirik' },
      { label: 'Nada Dasar', value: 'D Mayor · 76 BPM' },
      { label: 'Peran', value: 'Komposer, Penulis Lirik, Vokal' },
    ],
  },
  {
    id: 'kursi-kursi-yang-menunggu',
    index: '03',
    category: 'teater',
    categoryLabel: 'Pentas Teater',
    title: 'Kursi-Kursi yang Menunggu',
    year: '2025',
    durationOrFormat: '45 Menit · Pentas Studio',
    role: 'Sutradara Panggung & Tata Cahaya',
    summary:
      'Pertunjukan teater kontemporer dengan lima kursi kayu dan satu sorotan cahaya vertikal, mengisahkan orang-orang yang tertahan di ruang tunggu birokrasi dan ingatan.',
    directorNote:
      'Mengubah panggung studio menjadi ruang gambar tiga dimensi: setiap pergeseran kursi menciptakan komposisi garis dan bayangan baru.',
    image: '/src/assets/images/work_theater_stage_1796142330008.jpg',
    imageAlt: 'Pementasan teater Kursi-Kursi yang Menunggu di bawah sorotan lampu tunggal biru dongker',
    featured: true,
    credits: [
      { label: 'Format', value: 'Teater Kontemporer' },
      { label: 'Peran', value: 'Sutradara, Penata Cahaya' },
      { label: 'Lokasi', value: 'Gelanggang Remaja & Ruang Pentas UNJ' },
    ],
  },
  {
    id: 'frekuensi-pukul-dua',
    index: '04',
    category: 'film',
    categoryLabel: 'Film Pendek',
    title: 'Frekuensi Pukul Dua',
    year: '2024',
    durationOrFormat: '09 Menit · Eksperimental',
    role: 'Sutradara & Penyunting Gambar',
    summary:
      'Esai visual eksperimental tentang mahasiswa komunikasi yang menyusun arsip siaran radio tengah malam melalui potongan sketsa tangan dan rekaman kaset.',
    directorNote:
      'Eksperimen transisi gambar tangan ke rekaman video mini-DV untuk mempertanyakan batas antara dokumentasi dan ingatan subjektif.',
    motifVariant: 'cinema-slate',
    credits: [
      { label: 'Format', value: 'Esai Film Eksperimental' },
      { label: 'Peran', value: 'Sutradara, Ilustrator Frame, Editor' },
      { label: 'Medium', value: 'Digital + Animasi Sketsa Tinta' },
    ],
  },
  {
    id: 'surat-tanpa-perangko',
    index: '05',
    category: 'lagu',
    categoryLabel: 'Lagu',
    title: 'Surat Tanpa Perangko',
    year: '2024',
    durationOrFormat: '04:08 · Balada Kamar',
    role: 'Penulis Lirik & Komposisi',
    summary:
      'Nomor balada bertempo lambat yang ditulis di sela tugas perkuliahan komunikasi digital—tentang pesan-pesan yang hanya selesai di halaman buku catatan.',
    directorNote:
      'Disusun dengan petikan arpeggio sederhana agar lirik menjadi fokus utama, layaknya monolog teater yang dinyanyikan.',
    audioTrackId: 'surat-perangko',
    motifVariant: 'vinyl-wave',
    lyricsExcerpt: [
      'Kutulis namamu di tepi margin catatan kuliah,',
      'baris demi baris yang tak pernah sempat kumasukkan amplop,',
      'biar melodi saja yang mengetuk pintumu pelan.',
    ],
    credits: [
      { label: 'Format', value: 'Komposisi Vokal & Akustik' },
      { label: 'Nada Dasar', value: 'A Minor · 68 BPM' },
      { label: 'Peran', value: 'Penulis Lirik, Komposer' },
    ],
  },
  {
    id: 'monolog-ruang-tunggu',
    index: '06',
    category: 'teater',
    categoryLabel: 'Pentas Teater',
    title: 'Monolog Ruang Tunggu',
    year: '2024',
    durationOrFormat: '30 Menit · Pentas Kampus',
    role: 'Penata Artistik & Aktor',
    summary:
      'Pentas monolog intim yang menggabungkan proyeksi sketsa garis langsung di dinding latar dengan akting minimalis di atas panggung sempit.',
    directorNote:
      'Memadukan keahlian menggambar dan teater: proyeksi sketsa berubah mengikuti ketegangan napas aktor di atas panggung.',
    motifVariant: 'stage-blueprint',
    credits: [
      { label: 'Format', value: 'Pentas Monolog & Proyeksi' },
      { label: 'Peran', value: 'Penata Artistik, Aktor' },
      { label: 'Lokasi', value: 'Kampus A UNJ, Rawamangun' },
    ],
  },
];
