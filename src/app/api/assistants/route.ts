import { NextResponse } from "next/server";
import { initialAssistants } from "@/lib/data/labData";

export async function GET() {
  return NextResponse.json({
    status: "success",
    timestamp: new Date().toISOString(),
    total: initialAssistants.length,
    assistants: initialAssistants,
  });
}
