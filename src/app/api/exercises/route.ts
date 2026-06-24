import { NextResponse } from "next/server";

export async function GET() {
  // Database functionality removed - Prisma removed
  return NextResponse.json({ error: "Database functionality unavailable" }, { status: 503 });
}
