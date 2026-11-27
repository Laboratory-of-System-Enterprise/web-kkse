export interface Assistant {
  id: string;
  idCard: string;
  name: string;
  role: string;
  division: string;
  generation: string;
  status: "active" | "alumni";
  specialization: string;
  email: string;
  jacketSize: string;
}

export interface PracticumModuleItem {
  code: string;
  semester: number;
  name: string;
  focus: string;
  weeks: string;
  software: string;
  description: string;
  topics: string[];
}

export interface EnterpriseProject {
  id: string;
  title: string;
  category: string;
  client: string;
  description: string;
  stack: string[];
  metrics: string;
  badge: string;
}

export interface ApplicationRecord {
  id: string;
  name: string;
  nim: string;
  email: string;
  gpa: string;
  division: string;
  portfolioUrl?: string;
  motivation?: string;
  submittedAt: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
}

export interface InquiryMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export const initialAssistants: Assistant[] = [
  {
    id: "asst-1",
    idCard: "LSE-ASST-01",
    name: "Daffa Anaqi Ali",
    role: "Koordinator Asisten Laboratorium",
    division: "Enterprise Architecture & ERP",
    generation: "Angkatan 2024",
    status: "active",
    specialization: "TOGAF 10, Odoo ERP, Next.js Fullstack",
    email: "daffa.lse@enterprise.lab.ac.id",
    jacketSize: "Size L (Official Lab Edition)",
  },
  {
    id: "asst-2",
    idCard: "LSE-ASST-02",
    name: "Siti Rahma Azzahra",
    role: "Wakil Koordinator & Kepala Divisi ERP",
    division: "SAP S/4HANA & Logistics",
    generation: "Angkatan 2024",
    status: "active",
    specialization: "SAP MM/SD, Python Customization, Data Migration",
    email: "siti.rahma@enterprise.lab.ac.id",
    jacketSize: "Size M (Official Lab Edition)",
  },
  {
    id: "asst-3",
    idCard: "LSE-ASST-03",
    name: "Fadhil Muhammad Rizky",
    role: "Kepala Divisi BPMN & Process Mining",
    division: "Process Workflow & RPA",
    generation: "Angkatan 2024",
    status: "active",
    specialization: "Celonis Process Mining, Camunda, BPMN 2.0",
    email: "fadhil.m@enterprise.lab.ac.id",
    jacketSize: "Size L (Official Lab Edition)",
  },
  {
    id: "asst-4",
    idCard: "LSE-ASST-04",
    name: "Alya Nurul Izzati",
    role: "Asisten Senior Analitik Enterprise",
    division: "Enterprise BI & Data Warehouse",
    generation: "Angkatan 2025",
    status: "active",
    specialization: "BigQuery Dimensional Modeling, Power BI",
    email: "alya.nurul@enterprise.lab.ac.id",
    jacketSize: "Size S (Official Lab Edition)",
  },
  {
    id: "alum-1",
    idCard: "LSE-ALUM-19",
    name: "Bagas Pratama, S.Kom.",
    role: "Alumni LSE 2023 • Senior ERP Consultant",
    division: "Accenture Indonesia",
    generation: "Alumni 2023",
    status: "alumni",
    specialization: "SAP S/4HANA Finance Lead Consultant",
    email: "bagas@accenture.alumni.lse",
    jacketSize: "Alumni Hall of Fame",
  },
  {
    id: "alum-2",
    idCard: "LSE-ALUM-12",
    name: "Nabila Kusuma, S.Kom.",
    role: "Alumni LSE 2022 • Enterprise Architect",
    division: "Bank Mandiri (Persero) Tbk",
    generation: "Alumni 2022",
    status: "alumni",
    specialization: "Core Banking Systems & TOGAF Blueprinting",
    email: "nabila@mandiri.alumni.lse",
    jacketSize: "Alumni Hall of Fame",
  },
];

export const initialModules: PracticumModuleItem[] = [
  {
    code: "LSE-MOD-01",
    semester: 3,
    name: "Pemodelan & Rekayasa Proses Bisnis",
    focus: "BPMN 2.0 & Workflow Engineering",
    weeks: "7 Minggu Asistensi",
    software: "Camunda Modeler, Bizagi BPM, Signavio",
    description: "Mempelajari dekonstruksi proses bisnis konvensional menjadi diagram alir BPMN 2.0 terstandarisasi, identifikasi aktivitas non-value-added, serta simulasi eksekusi alur kerja.",
    topics: [
      "Sintaks & Semantik Lanjutan BPMN 2.0",
      "Pemetaan As-Is vs To-Be Process Architecture",
      "Message & Signal Events, Compensation & Error Handling",
      "Eksekusi Engine Workflow Camunda",
    ],
  },
  {
    code: "LSE-MOD-02",
    semester: 4,
    name: "Konfigurasi & Implementasi ERP",
    focus: "Core ERP Modules & Customization",
    weeks: "8 Minggu Asistensi",
    software: "Odoo Enterprise 17, SAP S/4HANA Trial, PostgreSQL",
    description: "Konfigurasi langsung siklus bisnis enterprise: Order-to-Cash, Procure-to-Pay, Manajemen Gudang (Inventory Valuation), dan integrasi pencatatan jurnal umum otomatis.",
    topics: [
      "Inisialisasi Chart of Accounts & Company Structure",
      "Konfigurasi Siklus Pembelian & Penjualan Terintegrasi",
      "Multi-Warehouse Routing & Stock Moves",
      "Pembuatan Modul Kustom Odoo dengan Python",
    ],
  },
  {
    code: "LSE-MOD-03",
    semester: 5,
    name: "Arsitektur Enterprise & Tata Kelola",
    focus: "TOGAF 10 ADM & ArchiMate Modeling",
    weeks: "6 Minggu Asistensi",
    software: "Archi, Visual Paradigm, Sparx Systems",
    description: "Perancangan dokumen arsitektur komprehensif melintasi 4 domain: Business Architecture, Data Architecture, Application Architecture, dan Technology Infrastructure.",
    topics: [
      "TOGAF 10 Architecture Development Method (ADM Phase A-H)",
      "Notasi ArchiMate 3.1 & Cross-Layer Dependency",
      "Analisis Kesenjangan (Gap Analysis) & Migrasi Sistem",
      "IT Governance Matrix berbasis COBIT 2019",
    ],
  },
  {
    code: "LSE-MOD-04",
    semester: 6,
    name: "Process Mining & Analitik Enterprise",
    focus: "Algorithmic Log Mining & Optimization",
    weeks: "6 Minggu Asistensi",
    software: "Celonis Process Mining, Disco, Power BI",
    description: "Menghubungkan event log sistem transaksi nyata ke platform process mining untuk mendeteksi deviasi proses, bottlenecks, pelanggaran SLA, dan rekomendasi otomasi RPA.",
    topics: [
      "Ekstraksi & Transformasi Event Logs (Case ID, Timestamp, Activity)",
      "Conformance Checking & Happy Path Deviation",
      "Throughput Time & Bottleneck Analysis",
      "Root Cause Analysis & Prediktif Process Alerts",
    ],
  },
];

export const initialProjects: EnterpriseProject[] = [
  {
    id: "proj-1",
    title: "OmniTrack Supply Chain ERP",
    category: "Enterprise ERP System",
    client: "Mitra Koperasi Retail Regional",
    description: "Sistem ERP terdistribusi berbasis Odoo & Next.js untuk mengelola rantai pasok multi-gudang, forecasting permintaan otomatis, dan sinkronisasi pesanan point-of-sale secara real-time.",
    stack: ["Odoo 17", "Python", "Next.js", "PostgreSQL", "Docker"],
    metrics: "Penurunan stock-out 34% & akselerasi pemenuhan pesanan 2x lipat.",
    badge: "Production Ready",
  },
  {
    id: "proj-2",
    title: "ProcessLens Hospital Flow Mining",
    category: "Process Mining & BPMN",
    client: "Riset Rumah Sakit Pendidikan",
    description: "Ekstraksi log transaksi 250,000+ kunjungan pasien untuk memvisualisasikan deviasi alur pendaftaran, bottleneck ruang radiologi, dan pelanggaran SLA tanggap darurat.",
    stack: ["Celonis Studio", "BPMN 2.0", "Python Pandas", "FastAPI"],
    metrics: "Efisiensi lead-time rawat jalan sebesar 42 menit per pasien.",
    badge: "Awarded Paper 2025",
  },
  {
    id: "proj-3",
    title: "ArchSmart Corporate Blueprint Tool",
    category: "Enterprise Architecture",
    client: "Biro Perencanaan Sistem Informasi Kampus",
    description: "Platform visualisasi arsitektur TOGAF terpadu yang memetakan ketergantungan antar aplikasi akademik, server database, dan risiko single-point-of-failure secara otomatis.",
    stack: ["React", "TypeScript", "ArchiMate Engine", "Neo4j Graph DB"],
    metrics: "Audit arsitektur 120+ sistem informasi kampus terselesaikan.",
    badge: "Campus Live",
  },
  {
    id: "proj-4",
    title: "ExecutivePulse BI Dashboard",
    category: "Data Warehouse & BI",
    client: "Inkubator Bisnis & Startup Alumni",
    description: "Data warehouse skema bintang (star schema) terintegrasi dengan dasbor eksekutif untuk memonitor Customer Lifetime Value (CLV), Churn Rate, dan Inventory Turnover harian.",
    stack: ["BigQuery", "dbt", "Power BI", "Apache Airflow"],
    metrics: "Latency laporan keuangan eksekutif dipangkas dari 5 hari menjadi real-time.",
    badge: "Industry Certified",
  },
];

const globalStore = global as unknown as {
  __lse_applications?: ApplicationRecord[];
  __lse_inquiries?: InquiryMessage[];
};

if (!globalStore.__lse_applications) {
  globalStore.__lse_applications = [];
}
if (!globalStore.__lse_inquiries) {
  globalStore.__lse_inquiries = [];
}

export const applicationsStore = globalStore.__lse_applications;
export const inquiriesStore = globalStore.__lse_inquiries;
