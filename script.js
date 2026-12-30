const profil = {
  /* ===== BAGIAN 1: UBAH BIODATA & FOTO PROFIL ===== */
  nama: "Aldi Firansah Saputra",
  inisial: "AF",
  peran: "Desainer, Programmer & Konten Kreator",
  statusSingkat: "Mahasiswa · Lampung",
  lokasi: "Lampung, Indonesia",
  idTahun: "2026",
  email: "aldifiransahsaputra04@gmail.com",

  // Masukkan HANYA link URL gambar atau nama file lokal (tanpa tag <img>)
  foto: "https://github.com/user-attachments/assets/4abe8e90-385b-4ac9-ae39-a17994a98de1",

  bio: "Saya seorang mahasiswa Universitas Lampung angkatan 2025 jurusan Ilmu Komputer. Saya masih belum memiliki prestasi, namun saya memiliki proyek yang bisa dicoba semua orang.",

  minat: ["Desain", "Programming", "Konten Kreator", "Belajar hal baru"],

  statistik: [
    { label: "Skill", val: 23 },
    { label: "Kreatifitas", val: 51 },
    { label: "Ambisi", val: 42 },
    { label: "Keterampilan", val: 42 }
  ],

  /* ===== BAGIAN 2: UBAH TECH STACK & PENDIDIKAN ===== */
  techStack: [
    { nama: "HTML5", warna: "#e34f26" },
    { nama: "CSS3", warna: "#2965f1" },
    { nama: "JavaScript", warna: "#f7df1e" },
    { nama: "Java", warna: "#f89820" },
    { nama: "Figma", warna: "#a259ff" },
    { nama: "Git & GitHub", warna: "#c084fc" },
    { nama: "Linux / Arch", warna: "#1793d1" }
  ],

  pendidikan: {
    status: "Mahasiswa Ilmu Komputer (2025)",
    lokasi: "Universitas Lampung",
    fokus: "Sedang mendalami Web Development, Pengolahan Citra, dan Desain UI."
  },

  /* ===== BAGIAN 3: UBAH DAFTAR PROYEK & GAMBAR THUMBNAIL ===== */
  proyek: [
    {
      judul: "Percobaan membuat portofolio",
      kategori: "Web",
      tanggal: "10 Des 2026",
      deskripsi: "Eksperimen awal membangun website portofolio satu halaman bergaya gelap-ungu dengan kartu ID 3D dan efek bintang jatuh.",
      fitur: [
        "Tata letak satu halaman responsif (HTML, CSS, JS murni)",
        "Efek kartu ID 3D interaktif mengikuti mouse & sentuhan",
        "Animasi bintang jatuh berbasis HTML5 Canvas",
        "Deploy otomatis ke GitHub Pages"
      ],
      teknologi: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
      gambar: "img/preview-aboutme.jpg",
      fallback: "aboutme",
      demoUrl: "https://aldifiransah.github.io/aboutme/",
      repoUrl: "https://github.com/AldiFiransah/aboutme"
    },
    {
      judul: "Membuat pixellab",
      kategori: "Web",
      tanggal: "18–30 Des 2026",
      deskripsi: "Aplikasi pengolahan citra digital berbasis web yang berjalan penuh di browser menggunakan Canvas API tanpa library eksternal.",
      fitur: [
        "Konversi warna (Grayscale, Biner, HSV, YCbCr)",
        "Operasi piksel aritmetika, logika, intensitas & thresholding",
        "Histogram, normalisasi, matching & stretching",
        "Transformasi geometri, morfologi citra, serta DCT/RLE/Huffman"
      ],
      teknologi: ["HTML5", "CSS3", "JavaScript", "Canvas API"],
      gambar: "img/preview-pixellab.jpg",
      fallback: "pixellab",
      demoUrl: "",
      repoUrl: "https://github.com/AldiFiransah/pengolahan-citra-2517051012"
    },
    {
      judul: "Spotify mini",
      kategori: "Aplikasi",
      tanggal: "22–26 Nov 2026",
      deskripsi: "Pemutar musik lokal bergaya Spotify untuk file audio milik sendiri (MP3, FLAC, WAV, OGG, M4A) tanpa akun dan tanpa internet.",
      fitur: [
        "Tersedia 3 versi: Web (browser), Terminal (TUI), dan Desktop (Qt)",
        "Membaca cover album & metadata otomatis",
        "Visualizer audio, acak, ulang, pencarian & playlist",
        "Dibangun dan diuji di Arch Linux"
      ],
      teknologi: ["JavaScript", "Python", "Textual", "PyQt6"],
      gambar: "img/preview-spotify-mini.jpg",
      fallback: "spotify",
      demoUrl: "",
      repoUrl: "https://github.com/AldiFiransah/Spotify-Mini"
    }
  ],

  /* ===== BAGIAN 4: TAMBAH PRESTASI ===== */
  prestasi: [],

  /* ===== BAGIAN 5: UBAH LINK SOSIAL MEDIA ===== */
  sosial: [
    { nama: "Instagram", ikon: "instagram", handle: "@xpose28z", url: "https://www.instagram.com/xpose28z" },
    { nama: "TikTok", ikon: "tiktok", handle: "@hamster_c1huy", url: "https://www.tiktok.com/@hamster_c1huy" },
    { nama: "GitHub", ikon: "github", handle: "AldiFiransah", url: "https://github.com/AldiFiransah" },
    { nama: "YouTube", ikon: "youtube", handle: "@orang_hitam1", url: "https://www.youtube.com/@orang_hitam1" },
    { nama: "Discord", ikon: "discord", handle: "Gabung server", url: "https://discord.gg/pV8GebcCQ2" },
    { nama: "Gmail", ikon: "gmail", handle: "aldifiransahsaputra04@gmail.com", url: "mailto:aldifiransahsaputra04@gmail.com" }
  ]
};
