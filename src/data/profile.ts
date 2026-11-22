// Source: user's LinkedIn profile PDF (Nov 2026) + their LinkedIn posts.
export const profile = {
  name: "Moh. Denny Setiawan",
  shortName: "Denny Setiawan",
  role: "IT Technical Support · IT Consultant",
  headline: "Teknologi yang membuat layanan rumah sakit berjalan lancar.",
  workplace: "RSUD Nganjuk",
  position: "IT Staff",
  location: "Bojonegoro, Jawa Timur",
  linkedin: "https://www.linkedin.com/in/moh-dennysetiawan",
  email: "moh.dennysetiawan0115@gmail.com",
  phone: "0852-3675-5265",
  whatsapp: "https://wa.me/6285236755265",
  intro:
    "Lulusan Teknologi Informasi dengan sekitar 3 tahun pengalaman IT technical support dan solusi, kini IT Staff di RSUD Nganjuk.",
  about: [
    "Saya lulusan Teknik Informatika dengan sekitar 3 tahun pengalaman di bidang IT technical support dan solusi. Saya senang mempelajari teknologi baru dan menerapkannya untuk menjawab tantangan nyata.",
    "Dengan latar belakang teknis yang kuat dan cara kerja yang kolaboratif, saya ingin terus berkontribusi menghadirkan solusi yang efektif — seperti yang saya lakukan sejak 2023 sebagai IT Staff di RSUD Nganjuk.",
    "Saya juga terlibat dalam perjalanan akreditasi rumah sakit, pengalaman yang menegaskan pentingnya kolaborasi, kerja tim, dan perbaikan berkelanjutan demi layanan kesehatan yang berkualitas dan keselamatan pasien.",
  ],
  stats: [
    { value: "3,5", label: "Tahun di RSUD Nganjuk" },
    { value: "4", label: "Sertifikasi" },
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
  roles: { title: string; period: string; length: string }[];
  points: string[];
};

export const experiences: Experience[] = [
  {
    org: "RSUD Nganjuk",
    place: "Nganjuk, Jawa Timur",
    duration: "3 tahun 6 bulan",
    kind: "Rumah sakit umum daerah",
    current: true,
    roles: [
      { title: "IT Staff", period: "Jan 2026 — Sekarang", length: "11 bulan" },
      { title: "IT Staff", period: "Jan 2024 — Des 2025", length: "2 tahun" },
      { title: "IT Staff", period: "Jun 2023 — Des 2023", length: "7 bulan" },
    ],
    points: [
      "Memberikan IT technical support untuk operasional layanan rumah sakit, termasuk dukungan jarak jauh dengan AnyDesk.",
      "Menangani perangkat keras IT dan penyimpanan data berbasis Synology.",
      "Berkontribusi dari sisi IT dalam proses akreditasi rumah sakit.",
    ],
  },
  {
    org: "Pengadilan Negeri Kediri Kelas 1-B",
    place: "Kota Kediri, Jawa Timur",
    duration: "2 bulan",
    kind: "Instansi pemerintah",
    roles: [{ title: "Web Programmer", period: "Feb 2020 — Mar 2020", length: "2 bulan" }],
    points: ["Mengerjakan pemrograman web untuk kebutuhan instansi."],
  },
];

export const education = [
  {
    school: "Universitas Nusantara PGRI Kediri",
    degree: "Sarjana (S1) Teknologi Informasi",
    period: "Sep 2017 — Agu 2021",
  },
];

export const topSkills = ["AnyDesk", "Synology", "IT Hardware Support"];

export const skillGroups = [
  {
    title: "IT Technical Support",
    items: ["IT Hardware Support", "Remote support (AnyDesk)", "Troubleshooting perangkat", "Dukungan pengguna"],
  },
  {
    title: "Infrastruktur & Data",
    items: ["Synology NAS", "Jaringan komputer", "Dasar AWS Cloud", "Pencadangan data"],
  },
  {
    title: "Pengembangan Web",
    items: ["Web programming", "Sistem informasi akademik", "QR Code", "Notifikasi WhatsApp"],
  },
  {
    title: "Teknologi Baru",
    items: ["Dasar Artificial Intelligence", "Software testing", "Cloud computing", "IT consulting"],
  },
];

export const softSkills = ["Kolaborasi", "Kerja tim", "Pemecahan masalah", "Cepat belajar", "Perbaikan berkelanjutan"];

export const languages = [
  { name: "Indonesia", level: "Bahasa ibu", score: 5 },
  { name: "Inggris", level: "Kerja terbatas", score: 3 },
  { name: "Arab", level: "Kerja terbatas", score: 3 },
  { name: "Jepang", level: "Dasar", score: 1 },
];

export type Certification = { title: string; issuer: string; url?: string };

export const certifications: Certification[] = [
  { title: "Belajar Jaringan Komputer untuk Pemula", issuer: "Jaringan komputer" },
  { title: "Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)", issuer: "Cloud · AWS" },
  { title: "Belajar Dasar AI", issuer: "Artificial Intelligence" },
  {
    title: "Software Testing Tutorial",
    issuer: "Great Learning Academy · 2024",
    url: "https://www.linkedin.com/posts/moh-dennysetiawan_software-testing-tutorial-course-completion-activity-7232631713611276288-oJhJ",
  },
];

export const publications = [
  {
    title:
      "Penerapan QR Code sebagai Media Absensi yang Didukung WhatsApp sebagai Notifikasi Pembayaran pada SIAKAD",
    summary:
      "Memanfaatkan QR Code untuk absensi dan WhatsApp untuk notifikasi pembayaran pada sistem informasi akademik.",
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

export const navItems = [
  { to: "/", label: "Beranda" },
  { to: "/tentang", label: "Tentang" },
  { to: "/pengalaman", label: "Pengalaman" },
  { to: "/keahlian", label: "Keahlian" },
  { to: "/sorotan", label: "Sorotan" },
  { to: "/kontak", label: "Kontak" },
] as const;
