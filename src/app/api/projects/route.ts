import { NextResponse } from "next/server";
import { initialProjects } from "@/lib/data/labData";

export async function GET() {
  return NextResponse.json({
    status: "success",
    totalProjects: initialProjects.length,
    projects: initialProjects,
  });
}
