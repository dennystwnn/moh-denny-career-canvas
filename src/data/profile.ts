// Source: user's Resume PDF + LinkedIn profile PDF (Nov 2026) + their LinkedIn posts.
export const profile = {
  name: "Moh. Denny Setiawan",
  shortName: "Denny Setiawan",
  role: "IT Technical Support · IT Consultant",
  headline: "Menghadirkan solusi teknologi yang praktis dan bermanfaat.",
  workplace: "RSUD Nganjuk",
  position: "IT Staff",
  location: "Madiun, Jawa Timur",
  linkedin: "https://www.linkedin.com/in/moh-dennysetiawan",
  email: "moh.dennysetiawan0115@gmail.com",
  phone: "0852-3675-5265",
  whatsapp: "https://wa.me/6285236755265",
  intro:
    "Sarjana Teknik Informatika dengan lebih dari 3 tahun pengalaman dukungan teknis IT, troubleshooting jaringan, dan administrasi sistem — kini IT Staff di RSUD Nganjuk.",
  about: [
    "Saya merupakan lulusan S1 Teknik Informatika dengan pengalaman lebih dari 3 tahun di bidang dukungan teknis IT, troubleshooting jaringan, dan administrasi sistem.",
    "Terbiasa menangani berbagai permasalahan hardware, software, dan jaringan, memberikan dukungan teknis kepada pengguna, serta berkoordinasi dengan tim untuk memastikan sistem berjalan dengan baik.",
    "Saya senang mempelajari teknologi baru, mengeksplorasi berbagai solusi, dan terus mengembangkan kemampuan untuk menghadapi tantangan di dunia teknologi informasi.",
  ],
  stats: [
    { value: "3 +", label: "Tahun pengalaman IT" },
    { value: "5", label: "Sertifikasi" },
    { value: "1", label: "Publikasi ilmiah" },
    { value: "4", label: "Bahasa" },
  ],
};

export const values = [
  {
    title: "Kolaborasi",
    text: "Teknologi rumah sakit berhasil saat IT, tenaga medis, dan manajemen bergerak bersama.",
  },
  {
    title: "Solusi praktis",
    text: "Menerapkan teknologi baru untuk menjawab masalah nyata di lapangan, bukan sekadar teori.",
  },
  {
    title: "Perbaikan berkelanjutan",
    text: "Selalu mencari cara agar sistem dan proses hari ini lebih baik dari kemarin.",
  },
  {
    title: "Keselamatan pasien",
    text: "Setiap sistem yang andal pada akhirnya melindungi pasien dan kualitas layanan.",
  },
];

export type Experience = {
  org: string;
  place: string;
  duration: string;
  kind: string;
  current?: boolean;
  /** Perusahaan penyalur/kontrak, bila ada. */
  employers?: string[];
  roles: { title: string; period: string; length: string }[];
  points: string[];
};

export const experiences: Experience[] = [
  {
    org: "RSUD Nganjuk",
    place: "Nganjuk, Jawa Timur",
    duration: "3 tahun 6 bulan",
    kind: "Rumah sakit umum daerah · Kontrak",
    current: true,
    employers: ["PT. Mitra Sentral Usaha", "PT. Qiprah Multi Service", "PT. Kanaka Wiryu Mandiri"],
    roles: [
      { title: "IT Staff", period: "Jan 2026 — Sekarang", length: "11 bulan" },
      { title: "IT Staff", period: "Jan 2024 — Des 2025", length: "2 tahun" },
      { title: "IT Staff", period: "Jun 2023 — Des 2023", length: "7 bulan" },
    ],
    points: [
      "Melakukan troubleshooting dan perbaikan masalah jaringan (Wi-Fi, DNS, IP addressing).",
      "Menginstalasi, meng-update, dan memelihara sistem operasi Windows dan Linux.",
      "Melakukan perawatan dan upgrade hardware komputer serta perangkat pendukung (printer, scanner).",
      "Memberikan dukungan remote menggunakan AnyDesk untuk pengguna internal.",
      "Mengelola sistem helpdesk dan ticketing menggunakan Notion untuk pelacakan permintaan dan masalah IT.",
      "Melaporkan bug dan permintaan pengguna terkait aplikasi SIMRS kepada tim pengembang.",
      "Mengelola inventaris perangkat IT dan dokumentasi teknis.",
      "Berkontribusi dari sisi IT dalam proses akreditasi rumah sakit.",
    ],
  },
  {
    org: "Pengadilan Negeri Kediri Kelas 1-B",
    place: "Kota Kediri, Jawa Timur",
    duration: "2 bulan",
    kind: "Instansi pemerintah · Magang",
    roles: [{ title: "Web Developer (Magang)", period: "Feb 2020 — Mar 2020", length: "2 bulan" }],
    points: ["Mengembangkan aplikasi antrian pelayanan berbasis web untuk mendukung efisiensi pelayanan publik."],
  },
];

export const education = [
  {
    school: "Universitas Nusantara PGRI Kediri",
    degree: "S1 Teknik Informatika · S.Kom.",
    period: "Sep 2017 — Agu 2021",
    gpa: "3,54",
  },
];

export const topSkills = ["AnyDesk", "Synology", "IT Hardware Support"];

export const skillGroups = [
  {
    title: "Jaringan",
    items: ["Troubleshooting Wi-Fi", "DNS & TCP/IP", "IP addressing", "Manajemen jaringan dasar"],
  },
  {
    title: "Sistem",
    items: ["Administrasi Windows", "Administrasi Linux", "Dasar Active Directory", "Instalasi & update OS"],
  },
  {
    title: "Storage",
    items: ["NAS Synology", "Sharing folder", "Backup data", "Pengaturan quota"],
  },
  {
    title: "Hardware",
    items: ["Perbaikan komputer", "Printer & scanner", "Upgrade komponen", "Inventaris perangkat IT"],
  },
  {
    title: "Dukungan Pengguna",
    items: ["Remote support (AnyDesk/TeamViewer)", "Helpdesk & ticketing (Notion)", "Pelaporan bug SIMRS", "Dokumentasi teknis"],
  },
  {
    title: "Cloud, DevOps & Web",
    items: ["Dasar AWS Cloud", "Dasar DevOps", "Software testing", "Aplikasi web antrian"],
  },
];

export const softSkills = [
  "Komunikasi efektif",
  "Manajemen waktu",
  "Pemecahan masalah analitis",
  "Kerja tim & kolaborasi",
  "Adaptabilitas & cepat belajar",
];

export const languages = [
  { name: "Indonesia", level: "Bahasa ibu", score: 5 },
  { name: "Inggris", level: "Kerja terbatas", score: 3 },
  { name: "Arab", level: "Kerja terbatas", score: 3 },
  { name: "Jepang", level: "Dasar", score: 1 },
];

// ─── Dokumen asli ────────────────────────────────────────────────────────────
// Isi `url` dengan tautan dokumen asli (mis. Google Drive, Dicoding, PDF).
// Selama `url` masih kosong (""), kartu tampil dengan label "Tautan segera hadir".

export type Certification = { title: string; issuer: string; period?: string; url: string };

export const certifications: Certification[] = [
  {
    title: "Belajar Jaringan Komputer untuk Pemula",
    issuer: "Dicoding Indonesia",
    period: "Okt 2024 — Okt 2027",
    url: "https://www.dicoding.com/certificates/0LZ04GNRNP65", // TODO: tempel link sertifikat di sini
  },
  {
    title: "Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)",
    issuer: "Dicoding Indonesia",
    period: "Okt 2024 — Okt 2027",
    url: "", // TODO: tempel link sertifikat di sini
  },
  {
    title: "Belajar Dasar-Dasar DevOps",
    issuer: "Dicoding Indonesia",
    period: "Sep 2024 — Sep 2027",
    url: "https://www.dicoding.com/certificates/4EXG7E95QPRL", // TODO: tempel link sertifikat di sini
  },
  {
    title: "Belajar Dasar AI",
    issuer: "Artificial Intelligence",
    url: "", // TODO: tempel link sertifikat di sini
  },
  {
    title: "Software Testing Tutorial",
    issuer: "Great Learning Academy",
    period: "2024",
    // Sementara mengarah ke postingan LinkedIn berisi sertifikat; ganti bila perlu.
    url: "https://www.linkedin.com/posts/moh-dennysetiawan_software-testing-tutorial-course-completion-activity-7232631713611276288-oJhJ",
  },
];

export type Publication = { title: string; summary: string; url: string };

export const publications: Publication[] = [
  {
    title:
      "Penerapan QR Code sebagai Media Absensi yang Didukung WhatsApp sebagai Notifikasi Pembayaran pada SIAKAD",
    summary:
      "Memanfaatkan QR Code untuk absensi dan WhatsApp untuk notifikasi pembayaran pada sistem informasi akademik.",
    url: "https://jurnalteknik.unisla.ac.id/index.php/informatika/article/view/619", // TODO: tempel link publikasi (jurnal/PDF) di sini
  },
];

export const highlights = [
  {
    date: "November 2026",
    tag: "Akreditasi",
    title: "Bagian dari perjalanan akreditasi rumah sakit",
    text: "Pengalaman berharga yang menegaskan pentingnya kolaborasi, kerja tim, dan perbaikan berkelanjutan untuk layanan kesehatan yang berkualitas dan aman bagi pasien. Sebagai bagian dari tim IT RSUD Nganjuk, saya berkontribusi lewat teknologi dan IT support.",
    tags: ["#HealthcareIT", "#Teamwork", "#ContinuousImprovement"],
    url: "https://www.linkedin.com/posts/moh-dennysetiawan_healthcareit-informationtechnology-teamwork-activity-7524387884917968896-iju4",
  },
  {
    date: "Agustus 2024",
    tag: "Sertifikat",
    title: "Menyelesaikan kursus Software Testing Tutorial",
    text: "Kursus dari Great Learning Academy tentang dasar-dasar pengujian perangkat lunak — bekal untuk memastikan sistem yang dipakai sehari-hari benar-benar andal.",
    tags: ["#GreatLearningAcademy", "#SoftwareTesting"],
    url: "https://www.linkedin.com/posts/moh-dennysetiawan_software-testing-tutorial-course-completion-activity-7232631713611276288-oJhJ",
  },
];

// ─── Proyek ──────────────────────────────────────────────────────────────────
// Tambahkan proyek web/aplikasi Anda di sini. `url` = demo/situs, `repo` = kode (opsional).
// Biarkan "" bila belum ada tautan.
export type Project = { title: string; year: string; type: string; summary: string; tech: string[]; url: string; repo: string };

export const projects: Project[] = [
  {
    title: "Aplikasi Antrian Pelayanan Berbasis Web",
    year: "2020",
    type: "Aplikasi web",
    summary: "Sistem antrian untuk Pengadilan Negeri Kediri Kelas 1-B agar pelayanan publik lebih tertib dan efisien.",
    tech: ["Web", "PHP", "MySQL"],
    url: "", // TODO: tautan demo
    repo: "", // TODO: tautan kode
  },
  {
    title: "Absensi QR Code + Notifikasi WhatsApp untuk SIAKAD",
    year: "2021",
    type: "Sistem informasi",
    summary: "Absensi memakai QR Code dengan notifikasi pembayaran lewat WhatsApp pada sistem informasi akademik.",
    tech: ["QR Code", "WhatsApp API", "Web"],
    url: "",
    repo: "",
  },
  {
    title: "Sistem Ujian Online dan Manajemen Penilaian PKL",
    year: "2026",
    type: "Aplikasi web",
    summary: "Pengembangan aplikasi ujian berbasis web yang menyediakan simulasi pengerjaan soal, penilaian otomatis, pemantauan hasil ujian, serta pengelolaan bank soal melalui dashboard guru.",
    tech: ["v0", "Vercel", "Next.js", "React.js", "Tailwind CSS"],
    url: "https://v0-intern-exam.vercel.app/demo", // TODO: tautan demo
    repo: "", // TODO: tautan kode
  },
];

export const navItems = [
  { to: "/#beranda", label: "Beranda" },
  { to: "/#sorotan", label: "Sorotan" },
  { to: "/#tentang", label: "Tentang" },
  { to: "/#pengalaman", label: "Pengalaman" },
  { to: "/#keahlian", label: "Keahlian" },
  { to: "/#proyek", label: "Proyek" },
  { to: "/#kontak", label: "Kontak" },
] as const;
