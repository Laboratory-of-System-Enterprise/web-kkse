import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "success",
    period: "Semester Ganjil 2024/2025",
    isOpen: true,
    minGpa: 3.25,
    eligibleSemesters: [3, 5],
    tracks: [
      "Enterprise Architecture & TOGAF",
      "ERP Implementation (Odoo/SAP)",
      "BPMN & Process Mining (Celonis)",
      "Enterprise Analytics & BigQuery",
    ],
    timeline: [
      { step: 1, title: "Pendaftaran Online & Berkas", date: "Periode Berjalan" },
      { step: 2, title: "Uji Teknis & Pemodelan Sistem", date: "Gelombang Terjadwal" },
      { step: 3, title: "Wawancara Komprehensif", date: "Gedung B FTI Ruang B.304" },
      { step: 4, title: "Inagurasi & Penyerahan Jas Lab", date: "Awal Semester" },
    ],
  });
}
