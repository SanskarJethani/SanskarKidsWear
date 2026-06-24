import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { generateCardNumber } from "@/lib/razorpay";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { razorpayOrderId, razorpayPaymentId, razorpaySignature, planId } = await request.json();

    if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature || !planId) {
      return NextResponse.json({ error: "Missing required verification parameters" }, { status: 400 });
    }

    const plan = await db.plan.findUnique({
      where: { id: planId }
    });

    if (!plan) {
      return NextResponse.json({ error: "Plan not found" }, { status: 404 });
    }

    const isMock = razorpayOrderId.startsWith("order_mock_");
    let signatureIsValid = false;

    if (isMock) {
      // Mock Sandbox Verification
      signatureIsValid = razorpaySignature === "mock_signature";
    } else {
      // Real Razorpay Hmac Verification
      const keySecret = process.env.RAZORPAY_KEY_SECRET;
      if (!keySecret) {
        return NextResponse.json({ error: "Server Configuration Error: Secret key missing" }, { status: 500 });
      }
      const generatedSignature = crypto
        .createHmac("sha256", keySecret)
        .update(`${razorpayOrderId}|${razorpayPaymentId}`)
        .digest("hex");
      signatureIsValid = generatedSignature === razorpaySignature;
    }

    if (!signatureIsValid) {
      // Update payment record to FAILED
      await db.payment.updateMany({
        where: { razorpayOrderId },
        data: { status: "FAILED" }
      });
      return NextResponse.json({ error: "Invalid payment signature verification failed" }, { status: 400 });
    }

    const userId = (session.user as any).id;

    // Use transaction to ensure payment update and membership creation are atomic
    await db.$transaction(async (tx) => {
      // 1. Find and update the pending payment
      const payment = await tx.payment.findFirst({
        where: { razorpayOrderId }
      });

      if (payment) {
        await tx.payment.update({
          where: { id: payment.id },
          data: {
            status: "SUCCESS",
            razorpayPaymentId,
            razorpaySignature,
          }
        });
      } else {
        // Fallback: create payment record if not found
        await tx.payment.create({
          data: {
            userId,
            amount: plan.price,
            currency: "INR",
            status: "SUCCESS",
            razorpayOrderId,
            razorpayPaymentId,
            razorpaySignature,
            description: `Purchase of ${plan.name} (Direct Verification)`,
          }
        });
      }

      // 2. Calculate dates
      const startDate = new Date();
      const endDate = new Date();
      endDate.setMonth(endDate.getMonth() + plan.duration);

      // 3. Check for existing active membership
      const existingMembership = await tx.membership.findFirst({
        where: {
          userId,
          status: "ACTIVE"
        }
      });

      if (existingMembership) {
        // Extend existing membership
        const newEndDate = new Date(existingMembership.endDate);
        newEndDate.setMonth(newEndDate.getMonth() + plan.duration);
        
        await tx.membership.update({
          where: { id: existingMembership.id },
          data: {
            endDate: newEndDate,
            planId: plan.id,
          }
        });
      } else {
        // Create new membership with unique card number
        await tx.membership.create({
          data: {
            userId,
            planId: plan.id,
            status: "ACTIVE",
            cardNumber: generateCardNumber(),
            startDate,
            endDate,
            autoRenew: true,
          }
        });
      }
    });

    return NextResponse.json({ success: true, message: "Payment verified and membership activated" });
  } catch (error) {
    console.error("Verification endpoint error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
