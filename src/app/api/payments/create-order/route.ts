import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { razorpay } from "@/lib/razorpay";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { planId } = await request.json();
    if (!planId) {
      return NextResponse.json({ error: "planId is required" }, { status: 400 });
    }

    const plan = await db.plan.findUnique({
      where: { id: planId }
    });

    if (!plan) {
      return NextResponse.json({ error: "Plan not found" }, { status: 404 });
    }

    const rzpKeyId = process.env.RAZORPAY_KEY_ID || "";
    const isMock = !rzpKeyId || rzpKeyId === "rzp_test_placeholder";

    let orderId: string;
    let orderDetails: any;

    if (isMock) {
      // Sandbox Simulator Flow
      orderId = `order_mock_${crypto.randomBytes(8).toString("hex")}`;
      orderDetails = {
        id: orderId,
        amount: plan.price * 100,
        currency: "INR",
        isMock: true,
      };
    } else {
      // Real Razorpay Flow
      try {
        const order = await razorpay.orders.create({
          amount: plan.price * 100, // Razorpay works in paise
          currency: "INR",
          receipt: `receipt_${crypto.randomBytes(4).toString("hex")}`,
        });
        orderId = order.id;
        orderDetails = {
          ...order,
          isMock: false,
        };
      } catch (err: any) {
        console.error("Razorpay order creation failed:", err);
        return NextResponse.json({ error: "Failed to create payment order with gateway" }, { status: 500 });
      }
    }

    // Insert PENDING payment record
    await db.payment.create({
      data: {
        userId: (session.user as any).id,
        amount: plan.price,
        currency: "INR",
        status: "PENDING",
        razorpayOrderId: orderId,
        description: `Purchase of ${plan.name}`,
      }
    });

    return NextResponse.json(orderDetails);
  } catch (error) {
    console.error("Create order endpoint error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
