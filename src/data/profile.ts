export const profile = {
  name: "Moh. Denny Setiawan",
  shortName: "Denny Setiawan",
  role: "Healthcare IT",
  headline: "Teknologi yang membuat layanan rumah sakit berjalan lancar.",
  workplace: "RSUD Nganjuk",
  position: "Staff IT",
  location: "Nganjuk, Jawa Timur",
  linkedin: "https://www.linkedin.com/in/moh-dennysetiawan",
  intro:
    "Staff IT di RSUD Nganjuk yang mendukung layanan kesehatan lewat teknologi dan IT support, agar dokter, perawat, dan staf bisa fokus melayani pasien.",
  about: [
    "Sebagai Staff IT di RSUD Nganjuk, peran saya adalah memastikan teknologi bekerja untuk orang-orang yang merawat pasien. Dari dukungan pengguna sehari-hari hingga kesiapan sistem, saya percaya IT yang baik adalah IT yang tidak terasa — semuanya berjalan lancar.",
    "Saya terlibat dalam perjalanan akreditasi rumah sakit, sebuah pengalaman yang menegaskan pentingnya kolaborasi, kerja tim, dan perbaikan berkelanjutan dalam menghadirkan layanan kesehatan yang berkualitas dan menjamin keselamatan pasien.",
    "Saya terus belajar dan berkembang — termasuk memperdalam software testing — karena sistem yang andal dimulai dari kualitas yang diuji dengan baik.",
  ],
};

export const values = [
  {
    title: "Kolaborasi",
    text: "Teknologi rumah sakit berhasil saat IT, tenaga medis, dan manajemen bergerak bersama.",
  },
  {
    title: "Kerja tim",
    text: "Mendukung rekan di setiap unit agar pekerjaan harian tidak terhambat masalah teknis.",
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
  title: string;
  org: string;
  period: string;
  kind: string;
  current?: boolean;
  points: string[];
};

export const experiences: Experience[] = [
  {
    title: "Staff IT",
    org: "RSUD Nganjuk",
    period: "Sekarang",
    kind: "Healthcare IT · IT Support",
    current: true,
    points: [
      "Memberikan dukungan teknologi dan IT support untuk operasional layanan rumah sakit.",
      "Berkontribusi dari sisi IT dalam proses akreditasi RSUD Nganjuk.",
      "Berkolaborasi dengan berbagai unit untuk menjaga kelancaran layanan dan keselamatan pasien.",
    ],
  },
  {
    title: "Pengembangan diri — Software Testing",
    org: "Great Learning Academy",
    period: "2024",
    kind: "Kursus daring · Bersertifikat",
    points: [
      "Menyelesaikan kursus “Software Testing Tutorial” untuk memahami dasar pengujian perangkat lunak.",
    ],
  },
];

export const skillGroups = [
  {
    title: "IT Support",
    items: ["Helpdesk & dukungan pengguna", "Troubleshooting perangkat", "Instalasi & perawatan PC", "Printer & periferal"],
  },
  {
    title: "Infrastruktur",
    items: ["Jaringan komputer", "Konektivitas antarunit", "Pemeliharaan sistem", "Pencadangan data"],
  },
  {
    title: "Healthcare IT",
    items: ["Dukungan sistem informasi RS", "Kesiapan akreditasi", "Dokumentasi IT", "Keamanan data pasien"],
  },
  {
    title: "Kualitas Software",
    items: ["Software testing", "Pengujian fungsional", "Pelaporan bug", "Uji penerimaan pengguna"],
  },
];

export const softSkills = ["Kolaborasi", "Kerja tim", "Komunikasi", "Pemecahan masalah", "Cepat belajar", "Perbaikan berkelanjutan"];

export const certifications = [
  {
    title: "Software Testing Tutorial",
    issuer: "Great Learning Academy",
    year: "2024",
    url: "https://www.linkedin.com/posts/moh-dennysetiawan_software-testing-tutorial-course-completion-activity-7232631713611276288-oJhJ",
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
