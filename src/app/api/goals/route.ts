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
    const goals = await db.fitnessGoal.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json(goals);
  } catch (error) {
    console.error("Goals GET error:", error);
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
    const { type, title, target, current, unit, deadline } = await request.json();

    if (!type || !title || target === undefined || current === undefined || !unit) {
      return NextResponse.json({ error: "Missing required goal parameters" }, { status: 400 });
    }

    const goal = await db.fitnessGoal.create({
      data: {
        userId,
        type,
        title,
        target: parseFloat(target),
        current: parseFloat(current),
        unit,
        deadline: deadline ? new Date(deadline) : null,
        status: "IN_PROGRESS",
      }
    });

    return NextResponse.json(goal, { status: 201 });
  } catch (error) {
    console.error("Goals POST error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id, current, status } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    const updatedData: any = {};
    if (current !== undefined) updatedData.current = parseFloat(current);
    if (status !== undefined) updatedData.status = status;

    const goal = await db.fitnessGoal.update({
      where: { id },
      data: updatedData
    });

    return NextResponse.json(goal);
  } catch (error) {
    console.error("Goals PUT error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "id is required" }, { status: 400 });
    }

    await db.fitnessGoal.delete({
      where: { id }
    });

    return NextResponse.json({ success: true, message: "Goal deleted successfully" });
  } catch (error) {
    console.error("Goals DELETE error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
