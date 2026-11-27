import { NextResponse } from "next/server";
import { initialModules } from "@/lib/data/labData";

export async function GET() {
  return NextResponse.json({
    status: "success",
    academicYear: "2024/2025",
    curriculum: "Kurikulum OBE Terstandarisasi",
    totalModules: initialModules.length,
    modules: initialModules,
  });
}
