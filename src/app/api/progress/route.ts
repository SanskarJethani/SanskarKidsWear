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
    const { weight, bodyFat, chest, waist, hips, biceps, thighs, notes, date } = await request.json();

    const progress = await db.progressEntry.create({
      data: {
        userId,
        weight: weight ? parseFloat(weight) : null,
        bodyFat: bodyFat ? parseFloat(bodyFat) : null,
        chest: chest ? parseFloat(chest) : null,
        waist: waist ? parseFloat(waist) : null,
        hips: hips ? parseFloat(hips) : null,
        biceps: biceps ? parseFloat(biceps) : null,
        thighs: thighs ? parseFloat(thighs) : null,
        notes: notes || null,
        date: date ? new Date(date) : new Date(),
      }
    });

    return NextResponse.json(progress, { status: 201 });
  } catch (error) {
    console.error("Progress POST error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
