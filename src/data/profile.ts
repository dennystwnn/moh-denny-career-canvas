export const profile = {
  name: "Moh. Denny Setiawan",
  role: "IT Security Specialist",
  company: "PT Sarana Pactindo",
  location: "Jakarta, Indonesia",
  linkedin: "https://www.linkedin.com/in/moh-dennysetiawan",
  summary:
    "Mahasiswa Teknik Informatika Universitas Mercu Buana yang berfokus pada jaringan komputer dan keamanan siber. Pengalaman saya di dunia IT berawal dari upaya sederhana memahami kehidupan manusia melalui teknologi komputer. Antusias, bermotivasi tinggi, memiliki jiwa kepemimpinan dan inisiatif, serta selalu mencari tantangan baru.",
  stats: [
    { value: "3+", label: "Tahun pengalaman" },
    { value: "500+", label: "Koneksi profesional" },
    { value: "3", label: "Program keahlian" },
  ],
};

export type Experience = {
  title: string;
  org: string;
  period: string;
  place: string;
  kind: string;
  current?: boolean;
  points: string[];
};

export const experiences: Experience[] = [
  {
    title: "IT Security",
    org: "PT Sarana Pactindo",
    period: "Feb 2024 — Sekarang",
    place: "Jakarta",
    kind: "Penuh waktu · Operasional",
    current: true,
    points: [
      "Menjaga keamanan infrastruktur di perusahaan penyedia solusi perbankan digital yang dipercaya lebih dari 30 bank.",
      "Bertanggung jawab pada operasional keamanan sistem dan jaringan dalam tim IT Security.",
    ],
  },
  {
    title: "Cybersecurity Technician for Entry-Level",
    org: "Metrodata Academy",
    period: "Agu 2023 — Des 2023",
    place: "Jakarta",
    kind: "Program pelatihan",
    points: [
      "Mempelajari Ethical Hacking, Cybersecurity Practitioner, dan Network Defense.",
    ],
  },
  {
    title: "Red Hat & IBM Academy — Hybrid Cloud AI",
    org: "Infinite Learning Indonesia",
    period: "Feb 2023 — Jun 2023",
    place: "Batam",
    kind: "Program pelatihan",
    points: [
      "Administrasi sistem Linux: konektivitas jaringan, LVM, manajemen user & group, dan instalasi otomatis.",
      "Manajemen penyimpanan dan SELinux.",
      "Mempelajari peran AI Practitioner dalam transformasi digital perusahaan dan penerapan pola AI.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Keamanan Siber",
    items: ["Network Defense", "Ethical Hacking", "Security Operations", "Hardening Sistem"],
  },
  {
    title: "Jaringan",
    items: ["Computer Network", "SD-WAN", "Konektivitas Jaringan", "Troubleshooting"],
  },
  {
    title: "Sistem & Cloud",
    items: ["Red Hat Enterprise Linux", "LVM & Storage", "SELinux", "Hybrid Cloud"],
  },
  {
    title: "Pribadi",
    items: ["Kepemimpinan", "Inisiatif", "Cepat belajar", "Kerja tim"],
  },
];

export const publications = [
  {
    title: "Analisis dan Implementasi SD-WAN dengan Media Akses Versa pada Jaringan PT. Lintasarta",
    authors: "Tedi Suarna, Taufik Firmansyah, Muhammad Denny Setiawan",
    venue: "Jurnal Ilmu Teknik dan Komputer (JITKOM) · Vol. 9 No. 2",
    year: "2025",
    url: "https://publikasi.mercubuana.ac.id/index.php/jitkom/issue/view/1123",
  },
];

export const education = [
  {
    school: "Universitas Mercu Buana",
    degree: "S1 Teknik Informatika",
    focus: "Jaringan Komputer & Keamanan Siber",
  },
];
