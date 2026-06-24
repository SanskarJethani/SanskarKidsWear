import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export async function GET() {
  // Database functionality removed - Prisma removed
  return NextResponse.json({ error: "Database functionality unavailable" }, { status: 503 });
}

export async function POST(request: Request) {
  return NextResponse.json({ error: "Database functionality unavailable" }, { status: 503 });
}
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
