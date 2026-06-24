import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const logs = await db.workoutLog.findMany({
      where: { userId },
      include: { exercise: true },
      orderBy: { date: "desc" }
    });

    return NextResponse.json(logs);
  } catch (error) {
    console.error("Workout log GET error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as any).id;
    const { exerciseId, sets, reps, weight, duration, notes, date } = await request.json();

    if (!exerciseId || sets === undefined || reps === undefined) {
      return NextResponse.json({ error: "Missing required log parameters" }, { status: 400 });
    }

    const log = await db.workoutLog.create({
      data: {
        userId,
        exerciseId,
        sets: parseInt(sets),
        reps: parseInt(reps),
        weight: weight ? parseFloat(weight) : null,
        duration: duration ? parseInt(duration) : null,
        notes: notes || null,
        date: date ? new Date(date) : new Date(),
      },
      include: { exercise: true }
    });

    return NextResponse.json(log, { status: 201 });
  } catch (error) {
    console.error("Workout log POST error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
