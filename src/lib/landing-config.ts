import type { LanyardMember } from "@/components/ui/team-lanyard-rail";
import type { PictureFrameStyle } from "@/components/ui/picture-rail-gallery";

export interface MissionConfigItem {
  code: string;
  text: string;
}

export interface ActivityConfigItem {
  id: string;
  title: string;
  artist: string;
  year: string;
  image: string;
  aspect: number;
  frame: PictureFrameStyle;
  mat: boolean;
  drop: number;
  description: string;
}

export interface PracticumCourseConfigItem {
  id: string;
  code: string;
  shortLabel: string;
  name: string;
  tagline: string;
  iconKey: "database" | "workflow" | "book";
  topics: string[];
}

export interface DivisionConfigItem {
  title: string;
  place: string;
  note: string;
  src: string;
}

export interface LandingConfig {
  hero: {
    tagline: string;
    word: string;
    heroImage: string;
    koorName: string;
    koorRole: string;
    koorCode: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    visionQuote: string;
    missions: MissionConfigItem[];
  };
  activities: {
    eyebrow: string;
    heading: string;
    caption: string;
    items: ActivityConfigItem[];
  };
  practicum: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    courses: PracticumCourseConfigItem[];
  };
  divisions: {
    eyebrow: string;
    heading: string;
    items: DivisionConfigItem[];
  };
  team: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    activeMembers: LanyardMember[];
    alumniMembers: LanyardMember[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    panelLabel: string;
    panelTitle: string;
    panelDesc: string;
    address: string;
    email: string;
    hours: string;
    subjectOptions: string[];
  };
  footer: {
    brandName: string;
    brandDesc: string;
    instagramUrl: string;
    githubUrl: string;
    linkedinUrl: string;
  };
  updatedAt?: string;
}

const PORTRAITS = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&h=960&q=85",
  "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=800&h=960&q=85",
];

const DROPS = [6, 20, 0, 13, 22, 4, 16, 9];

const DEFAULT_ACTIVE_MEMBERS: LanyardMember[] = [
  {
    id: "umar-azzam",
    name: "Umar Abdullah Azzam",
    role: "Kepala Divisi Litbang",
    team: "LSE-ASST-01 · 2024",
    image: PORTRAITS[0],
    bio: "Mengembangkan kajian keilmuan sistem ERP dan Manajemen Proses Bisnis serta pembaruan kurikulum praktikum laboratorium.",
    tags: ["Divisi Litbang", "Odoo & SAP", "Korps LSE"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 6,
  },
  {
    id: "daffa-anaqi",
    name: "Daffa Anaqi Ali",
    role: "Asisten Praktikum ERP",
    team: "LSE-ASST-02 · 2024",
    image: PORTRAITS[1],
    bio: "Mendampingi praktikum Enterprise Resource Planning serta konfigurasi alur bisnis terpadu pada platform Odoo & SAP.",
    tags: ["Praktikum ERP", "Odoo ERP", "Divisi Litbang"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 20,
  },
  {
    id: "siti-rahma",
    name: "Siti Rahma Azzahra",
    role: "Kepala Divisi RTK",
    team: "LSE-ASST-03 · 2024",
    image: PORTRAITS[2],
    bio: "Mengelola kesiapan ruang laboratorium, inventaris aset dan perangkat asistensi, serta layanan kesekretariatan harian.",
    tags: ["Divisi RTK", "Inventaris", "Operasional Lab"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 0,
  },
  {
    id: "fadhil-m",
    name: "Fadhil Muhammad Rizky",
    role: "Kepala Divisi Pengpel",
    team: "LSE-ASST-04 · 2024",
    image: PORTRAITS[3],
    bio: "Mengkoordinasikan workshop terbuka, program pengabdian masyarakat, dan penguatan relasi kemitraan eksternal laboratorium.",
    tags: ["Divisi Pengpel", "Pengabdian", "Kemitraan"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 13,
  },
  {
    id: "alya-nurul",
    name: "Alya Nurul Izzati",
    role: "Sekretaris",
    team: "LSE-ASST-05 · 2024",
    image: PORTRAITS[4],
    bio: "Mengelola tata persuratan resmi, notulensi rapat koordinasi, penyusunan jadwal asistensi, dan arsip dokumen lab.",
    tags: ["Sekretaris", "Administrasi", "Dokumentasi"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 22,
  },
  {
    id: "rayhan-m",
    name: "Muhammad Rayhan",
    role: "Bendahara",
    team: "LSE-ASST-06 · 2024",
    image: PORTRAITS[5],
    bio: "Mengatur perencanaan anggaran program kerja, pencatatan arus kas, serta pelaporan keuangan laboratorium secara akuntabel.",
    tags: ["Bendahara", "Keuangan Lab", "Korps LSE"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 4,
  },
  {
    id: "zahra-p",
    name: "Zahra Putri Maharani",
    role: "Anggota Divisi RTK",
    team: "LSE-ASST-07 · 2024",
    image: PORTRAITS[6],
    bio: "Mendukung pengelolaan fasilitas ruang laboratorium, logistik praktikum, dan kelancaran agenda kesekretariatan.",
    tags: ["Divisi RTK", "Tata Ruang", "Logistik"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 16,
  },
  {
    id: "rifqi-p",
    name: "Rifqi Pratama",
    role: "Anggota Divisi Litbang",
    team: "LSE-ASST-08 · 2024",
    image: PORTRAITS[7],
    bio: "Berfokus pada pengembangan studi kasus modul ERP dan Manajemen Proses Bisnis serta riset terapan asisten.",
    tags: ["Divisi Litbang", "BPMN 2.0", "ERP"],
    links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
    tone: 1,
    drop: 9,
  },
  ...[
    { name: "Farhan Hakim", role: "Asisten Praktikum ERP", focus: "Modul Sales & Inventory", cohort: "2024" },
    { name: "Nadia Khairunnisa", role: "Asisten Praktikum MPB", focus: "Pemodelan BPMN 2.0", cohort: "2024" },
    { name: "Aditya Maulana", role: "Asisten Praktikum ERP", focus: "Procurement & Purchasing", cohort: "2024" },
    { name: "Putri Salsabila", role: "Asisten Praktikum MPB", focus: "Analisis Proses As-Is / To-Be", cohort: "2024" },
    { name: "Rizky Ramadhan", role: "Anggota Divisi Litbang", focus: "Integrasi Modul ERP & BPMN", cohort: "2024" },
    { name: "Intan Permata Sari", role: "Anggota Divisi Pengpel", focus: "Pengabdian & Kemitraan", cohort: "2024" },
    { name: "Ilham Syahputra", role: "Asisten Praktikum ERP", focus: "Accounting & Invoicing", cohort: "2025" },
    { name: "Tania Febrianti", role: "Asisten Praktikum MPB", focus: "Workflow & Bottleneck", cohort: "2025" },
    { name: "Bagas Prakoso", role: "Asisten Praktikum ERP", focus: "Manufacturing & MRP", cohort: "2025" },
    { name: "Aulia Rahmawati", role: "Anggota Divisi RTK", focus: "Kesekretariatan & Aset Lab", cohort: "2025" },
    { name: "Kevin Pratama Putra", role: "Asisten Praktikum ERP", focus: "HRM & Payroll Module", cohort: "2025" },
    { name: "Dina Melati Putri", role: "Asisten Praktikum MPB", focus: "SOP & Tata Kelola Bisnis", cohort: "2025" },
    { name: "Hafizh Alfarizi", role: "Asisten Praktikum ERP", focus: "Point of Sale & CRM", cohort: "2025" },
    { name: "Syahira Nabila", role: "Anggota Divisi Litbang", focus: "Evaluasi Kinerja Proses Bisnis", cohort: "2025" },
    { name: "Galih Satria", role: "Asisten Praktikum MPB", focus: "BPMN Collaboration Diagram", cohort: "2025" },
    { name: "Muthia Aziza", role: "Asisten Praktikum ERP", focus: "Master Data & Reporting", cohort: "2025" },
  ].map((m, idx): LanyardMember => {
    const num = idx + 9;
    return {
      id: `asst-${num}`,
      name: m.name,
      role: m.role,
      team: `LSE-ASST-${String(num).padStart(2, "0")} · ${m.cohort}`,
      image: PORTRAITS[idx % PORTRAITS.length],
      bio: `Asisten aktif Laboratory of System Enterprise dengan fokus pendampingan pada ${m.focus}.`,
      tags: [m.focus, `Angkatan ${m.cohort}`, "Korps Asisten"],
      links: [{ label: "Email", href: "mailto:enterprise.lab@fti.unand.ac.id" }],
      tone: 1,
      drop: DROPS[num % DROPS.length],
    };
  }),
];

const DEFAULT_ALUMNI_MEMBERS: LanyardMember[] = [
  {
    id: "bagas-pratama",
    name: "Bagas Pratama, S.Kom.",
    role: "ERP Implementation Consultant",
    team: "Alumni 2023",
    image: PORTRAITS[5],
    bio: "Alumni LSE yang aktif mendukung penguatan materi konfigurasi keuangan dan modul enterprise di industri.",
    tags: ["ERP Finance", "Sistem Enterprise", "Alumni 2023"],
    tone: 1,
    drop: 6,
  },
  {
    id: "nabila-kusuma",
    name: "Nabila Kusuma, S.Kom.",
    role: "Business Process Analyst",
    team: "Alumni 2022",
    image: PORTRAITS[6],
    bio: "Merancang pemodelan dan rekayasa ulang alur proses bisnis serta keselarasan implementasi sistem ERP perusahaan.",
    tags: ["BPMN 2.0", "ERP Integration", "Alumni 2022"],
    tone: 1,
    drop: 20,
  },
  {
    id: "hendra-wijaya",
    name: "Hendra Wijaya, S.Kom.",
    role: "Supply Chain Analyst",
    team: "Alumni 2021",
    image: PORTRAITS[1],
    bio: "Berpengalaman dalam optimalisasi proses pengadaan dan integrasi rantai pasok sistem perusahaan.",
    tags: ["SCM", "ERP Logistics", "Alumni 2021"],
    tone: 1,
    drop: 0,
  },
  {
    id: "tiara-andini",
    name: "Tiara Andini, S.Kom.",
    role: "Lead Business Analyst",
    team: "Alumni 2022",
    image: PORTRAITS[2],
    bio: "Menganalisis transformasi alur bisnis digital dan pemetaan kebutuhan pengguna lintas departemen.",
    tags: ["Business Analyst", "BPMN", "Alumni 2022"],
    tone: 1,
    drop: 13,
  },
  ...[
    { name: "Dimas Aditya, S.Kom.", role: "Process Improvement Specialist", year: "2023", focus: "Process Mining" },
    { name: "Annisa Larasati, S.Kom.", role: "IT Governance Specialist", year: "2021", focus: "IT Audit" },
    { name: "Fajar Ramadhan, S.Kom.", role: "Enterprise Data Analyst", year: "2020", focus: "Data Analytics" },
    { name: "Maya Safira, S.Kom.", role: "ERP Project Coordinator", year: "2020", focus: "Project Delivery" },
    { name: "Raka Pratama, S.Kom.", role: "Business Process Specialist", year: "2023", focus: "BPMN 2.0" },
    { name: "Vina Oktaviani, S.Kom.", role: "SAP Functional Analyst", year: "2022", focus: "ERP Functional" },
    { name: "Bima Nugraha, S.Kom.", role: "Systems Integration Engineer", year: "2021", focus: "ERP Integration" },
    { name: "Larasati Dewi, S.Kom.", role: "Product Operations Lead", year: "2022", focus: "Ops Workflow" },
    { name: "Arif Rahman, S.Kom.", role: "ERP Technical Consultant", year: "2023", focus: "Odoo Custom" },
    { name: "Citra Amelia, S.Kom.", role: "Enterprise Risk Analyst", year: "2021", focus: "Process Governance" },
    { name: "Yoga Pratama, S.Kom.", role: "Solutions Consultant", year: "2020", focus: "ERP & Business Process" },
    { name: "Rina Wulandari, S.Kom.", role: "Quality Process Analyst", year: "2023", focus: "SOP Automation" },
    { name: "Faisal Akbar, S.Kom.", role: "Operations Systems Specialist", year: "2022", focus: "ERP Inventory" },
    { name: "Shafira Azzahra, S.Kom.", role: "Digital Transformation Analyst", year: "2023", focus: "Process Redesign" },
    { name: "Taufik Hidayat, S.Kom.", role: "Database & BI Specialist", year: "2021", focus: "Reporting" },
    { name: "Nisa Amalia, S.Kom.", role: "Enterprise Systems Specialist", year: "2020", focus: "ERP Support" },
  ].map((m, idx): LanyardMember => {
    const num = idx + 5;
    return {
      id: `alumni-${num}`,
      name: m.name,
      role: m.role,
      team: `Alumni ${m.year}`,
      image: PORTRAITS[(idx + 3) % PORTRAITS.length],
      bio: `Purna asisten Laboratory of System Enterprise angkatan ${m.year} dengan fokus keahlian pada ${m.focus}.`,
      tags: [m.focus, `Alumni ${m.year}`, "Purna Asisten"],
      tone: 1,
      drop: DROPS[num % DROPS.length],
    };
  }),
];

export const DEFAULT_LANDING_CONFIG: LandingConfig = {
  hero: {
    tagline: "LABORATORY OF SYSTEM",
    word: "ENTERPRISE",
    heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2200&q=85",
    koorName: "Rafi Yandra Maulana Fauzi",
    koorRole: "Koordinator Asisten Lab",
    koorCode: "DSI.SE.11.14",
  },
  about: {
    eyebrow: "Profil Laboratorium & Filosofi",
    title: "Pusat Keunggulan Rekayasa Sistem Enterprise",
    subtitle:
      "Laboratory of System Enterprise (LSE) merupakan laboratorium riset dan pengajaran di Jurusan Sistem Informasi, FTI Universitas Andalas yang berfokus pada bidang Enterprise Resource Planning (ERP) dan Manajemen Proses Bisnis.",
    visionQuote:
      "Menjadi pusat riset dan pengembangan talenta sistem enterprise yang bereputasi unggul dalam penguasaan Enterprise Resource Planning (ERP) dan Manajemen Proses Bisnis secara terintegrasi pada tahun 2030.",
    missions: [
      {
        code: "01",
        text: "Menyelenggarakan asistensi praktikum komprehensif berstandar industri pada bidang Enterprise Resource Planning (ERP) dan Manajemen Proses Bisnis.",
      },
      {
        code: "02",
        text: "Mendorong riset terapan kolaboratif antara sivitas akademika dengan industri nasional dan institusi pemerintahan.",
      },
      {
        code: "03",
        text: "Mencetak asisten laboratorium dan lulusan yang kompeten dalam implementasi sistem ERP serta pemodelan dan rekayasa proses bisnis.",
      },
    ],
  },
  activities: {
    eyebrow: "Agenda Laboratorium",
    heading: "Kegiatan Laboratorium",
    caption: "Geser bingkai ke kiri atau kanan, gunakan panah, atau klik foto yang aktif untuk melihat detail kegiatan.",
    items: [
      {
        id: "asistensi-praktikum",
        title: "Asistensi Praktikum ERP & MPB",
        artist: "Divisi Litbang LSE · Praktikum ERP & MPB",
        year: "Semester Aktif",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
        aspect: 1.45,
        frame: "walnut",
        mat: true,
        drop: -0.02,
        description:
          "Pendampingan praktikum mahasiswa Sistem Informasi dalam konfigurasi modul ERP serta pemodelan dan analisis Manajemen Proses Bisnis.",
      },
      {
        id: "upgrading-internal",
        title: "Upgrading Internal Korps Asisten",
        artist: "Koordinator Asisten · Pengurus Inti LSE",
        year: "Pembinaan SDM",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
        aspect: 1.38,
        frame: "wine",
        mat: false,
        drop: 0.08,
        description:
          "Pembekalan teknis, penyamaan standar materi praktikum, serta penguatan kapasitas keilmuan sistem enterprise bagi seluruh asisten.",
      },
      {
        id: "workshop-kajian",
        title: "Workshop & Kajian Sistem Enterprise",
        artist: "Divisi Litbang & Pengpel LSE",
        year: "Edukasi Terbuka",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
        aspect: 1.48,
        frame: "cream",
        mat: true,
        drop: -0.01,
        description:
          "Pelatihan tematik, seminar praktis, dan diskusi keilmuan mengenai implementasi ERP serta pemodelan dan optimasi proses bisnis bagi mahasiswa.",
      },
      {
        id: "studi-banding",
        title: "Studi Banding & Kunjungan Lab",
        artist: "Divisi Pengpel & RTK LSE",
        year: "Relasi Akademik",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
        aspect: 1.4,
        frame: "walnut",
        mat: false,
        drop: 0.09,
        description:
          "Agenda kunjungan dan diskusi bersama laboratorium atau himpunan lain untuk bertukar wawasan tata kelola lab dan praktik sistem informasi.",
      },
      {
        id: "regenerasi-inaugurasi",
        title: "Regenerasi Korps & Inaugurasi LSE",
        artist: "Keluarga Besar LSE · FTI Unand",
        year: "Tahunan",
        image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80",
        aspect: 1.45,
        frame: "wine",
        mat: true,
        drop: 0.02,
        description:
          "Pengukuhan anggota baru korps asisten laboratorium, penyematan jas dinas LSE, dan serah terima amanah kepengurusan setiap periode.",
      },
    ],
  },
  practicum: {
    eyebrow: "Praktikum Laboratorium",
    heading: "Praktikum yang Diampu",
    subtitle: "Dua mata praktikum utama Departemen Sistem Informasi: ERP dan Manajemen Proses Bisnis.",
    courses: [
      {
        id: "erp",
        code: "PRAKTIKUM 01",
        shortLabel: "Enterprise Resource Planning (ERP)",
        name: "Enterprise Resource Planning",
        tagline:
          "Integrasi aliran data dan proses bisnis lintas fungsi melalui konfigurasi modul inti perusahaan secara real-time.",
        iconKey: "database",
        topics: [
          "Master Data & Struktur Organisasi",
          "Siklus Procure-to-Pay",
          "Inventori & Multi-Gudang",
          "Siklus Order-to-Cash",
          "Produksi & Akuntansi Terintegrasi",
        ],
      },
      {
        id: "mpb",
        code: "PRAKTIKUM 02",
        shortLabel: "Manajemen Proses Bisnis (MPB)",
        name: "Manajemen Proses Bisnis",
        tagline:
          "Pemodelan alur kerja, identifikasi bottleneck, dan rekayasa ulang proses bisnis berstandar notasi BPMN 2.0.",
        iconKey: "workflow",
        topics: [
          "Konsep & Siklus Hidup BPM",
          "Pemodelan Standar BPMN 2.0",
          "Pemetaan Proses Berjalan (As-Is)",
          "Perancangan Target (To-Be)",
          "Simulasi Efisiensi & Waktu Siklus",
        ],
      },
    ],
  },
  divisions: {
    eyebrow: "Struktur & Kepengurusan",
    heading: "Divisi & Peran Laboratory of System Enterprise",
    items: [
      {
        src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80",
        title: "RTK",
        place: "Rumah Tangga dan Kesekretariatan",
        note: "Menjaga kesiapan fasilitas ruang laboratorium, inventaris aset dan perangkat asistensi, logistik praktikum, serta layanan kesekretariatan harian.",
      },
      {
        src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80",
        title: "Litbang",
        place: "Penelitian dan Pengembangan",
        note: "Mengembangkan kajian keilmuan sistem enterprise, pembaruan kurikulum modul ERP dan Manajemen Proses Bisnis (BPMN), serta mendorong riset terapan asisten.",
      },
      {
        src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80",
        title: "Pengpel",
        place: "Pengabdian dan Pengembangan",
        note: "Menyelenggarakan workshop edukasi terbuka, program pengabdian masyarakat berbasis sistem informasi, serta penguatan kemitraan eksternal.",
      },
      {
        src: "/images/foto-bersama-asisten-hd.jpg",
        title: "Koordinator Asisten",
        place: "Rafi Yandra Maulana Fauzi · DSI.SE.11.14",
        note: "Menyelaraskan agenda korps asisten, menjaga standar mutu pelaksanaan riset dan praktikum, serta mengawal kolaborasi antar divisi laboratorium.",
      },
      {
        src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
        title: "Sekretaris",
        place: "Administrasi & Tata Persuratan",
        note: "Mengelola tata persuratan resmi, notulensi rapat koordinasi, penyusunan jadwal asistensi, serta pengarsipan dokumen laboratorium secara tertib.",
      },
      {
        src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80",
        title: "Bendahara",
        place: "Perencanaan & Tata Kelola Keuangan",
        note: "Mengatur perencanaan anggaran program kerja, pencatatan arus kas, serta penyusunan pelaporan keuangan laboratorium secara akuntabel.",
      },
    ],
  },
  team: {
    eyebrow: "Corps Asisten Laboratorium",
    heading: "Tanda Pengenal & Tim Asisten",
    subtitle: "Geser rel secara horizontal, tarik pita lanyard, atau klik kartu untuk melihat sisi belakangnya.",
    activeMembers: DEFAULT_ACTIVE_MEMBERS,
    alumniMembers: DEFAULT_ALUMNI_MEMBERS,
  },
  contact: {
    eyebrow: "Kemitraan & Kontak",
    heading: "Jalin Kemitraan Bersama LSE",
    subtitle: "Terbuka untuk kolaborasi workshop, riset terapan, maupun kunjungan akademik.",
    panelLabel: "Sekretariat LSE",
    panelTitle: "Hubungi Kami",
    panelDesc: "Silakan hubungi sekretariat atau sampaikan rencana kolaborasi Anda melalui formulir.",
    address: "Departemen Sistem Informasi, FTI Unand, Padang",
    email: "enterprise.lab@fti.unand.ac.id",
    hours: "Senin – Jumat · 08.00 – 17.00 WIB",
    subjectOptions: ["Workshop & Seminar", "Riset & Studi Kasus", "Kunjungan Lab"],
  },
  footer: {
    brandName: "Laboratory of System Enterprise",
    brandDesc:
      "Laboratorium riset dan praktikum Departemen Sistem Informasi FTI Universitas Andalas yang berfokus pada Enterprise Resource Planning (ERP) dan Manajemen Proses Bisnis.",
    instagramUrl: "https://instagram.com",
    githubUrl: "https://github.com/Laboratory-of-System-Enterprise/web-kkse",
    linkedinUrl: "https://linkedin.com",
  },
};
