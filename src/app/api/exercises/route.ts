import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const exercises = await db.exercise.findMany({
      select: {
        id: true,
        name: true,
        muscleGroup: true
      },
      orderBy: { name: "asc" }
    });
    return NextResponse.json(exercises);
  } catch (error) {
    console.error("Exercises list GET error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
