import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Layers, CreditCard, Calendar, Star, AlertCircle } from "lucide-react";
import "./membership.css";

export const revalidate = 0;

export default async function MembershipDetailPage() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;

  // Fetch membership
  const membership = await db.membership.findFirst({
    where: { userId },
    include: { plan: true },
    orderBy: { createdAt: "desc" }
  });

  // Fetch payment history
  const payments = await db.payment.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" }
  });

  const getTierClass = (tier: string) => {
    switch (tier.toUpperCase()) {
      case "SILVER":
        return "tier-silver";
      case "GOLD":
        return "tier-gold";
      case "PLATINUM":
        return "tier-platinum";
      default:
        return "tier-silver";
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: "1.75rem", marginBottom: "8px", fontFamily: "var(--font-display)" }}>
          My Membership Card
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          View your virtual access credentials and transaction ledger.
        </p>
      </div>

      {membership ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px" }} className="grid-cols-2">
          {/* Virtual Gym Card Rendering */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={{ fontSize: "1.2rem", fontFamily: "var(--font-display)" }}>Virtual Member Card</h2>
            <div className="virtual-card-wrapper">
              <div className={`virtual-card ${getTierClass(membership.plan.tier)}`}>
                {/* Top Section */}
                <div className="card-top">
                  <div className="card-logo">
                    <div style={{ background: "rgba(255, 255, 255, 0.2)", padding: "4px", borderRadius: "6px", display: "flex" }}>
                      <Layers size={14} color="#fff" />
                    </div>
                    <span className="card-logo-text">SANSKAR KIDS</span>
                  </div>
                  <span className="badge badge-accent" style={{ background: "rgba(255, 255, 255, 0.2)", color: "#fff", border: "none" }}>
                    {membership.plan.tier}
                  </span>
                </div>

                {/* Middle Section (Card Number) */}
                <div className="card-middle">
                  <p className="card-number">{membership.cardNumber}</p>
                </div>

                {/* Bottom Section */}
                <div className="card-bottom">
                  <div className="member-info">
                    <span className="member-label">Card Holder</span>
                    <span className="member-name">{session.user?.name || "Athlete Member"}</span>
                  </div>

                  {/* Decorative Mock QR Code */}
                  <div className="card-qr-mock">
                    <div className="qr-row">
                      <div className="qr-pixel" />
                      <div className="qr-pixel-light" />
                      <div className="qr-pixel" />
                      <div className="qr-pixel" />
                    </div>
                    <div className="qr-row">
                      <div className="qr-pixel-light" />
                      <div className="qr-pixel" />
                      <div className="qr-pixel-light" />
                      <div className="qr-pixel" />
                    </div>
                    <div className="qr-row">
                      <div className="qr-pixel" />
                      <div className="qr-pixel-light" />
                      <div className="qr-pixel" />
                      <div className="qr-pixel-light" />
                    </div>
                    <div className="qr-row">
                      <div className="qr-pixel" />
                      <div className="qr-pixel" />
                      <div className="qr-pixel-light" />
                      <div className="qr-pixel" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Plan Info Details */}
            <div className="glass-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <h3 style={{ fontSize: "1.1rem", fontFamily: "var(--font-display)" }}>Membership Details</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.9rem" }}>
                <div className="flex-between" style={{ borderBottom: "1px solid var(--surface-border)", paddingBottom: "8px" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Plan Name</span>
                  <span>{membership.plan.name}</span>
                </div>
                <div className="flex-between" style={{ borderBottom: "1px solid var(--surface-border)", paddingBottom: "8px" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Status</span>
                  <span className="badge badge-accent" style={{ background: "rgba(34, 197, 94, 0.15)", color: "#4ADE80", borderColor: "rgba(34, 197, 94, 0.3)" }}>
                    {membership.status}
                  </span>
                </div>
                <div className="flex-between" style={{ borderBottom: "1px solid var(--surface-border)", paddingBottom: "8px" }}>
                  <span style={{ color: "var(--text-secondary)" }}>Start Date</span>
                  <span>{new Date(membership.startDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
                </div>
                <div className="flex-between" style={{ paddingBottom: "4px" }}>
                  <span style={{ color: "var(--text-secondary)" }}>End Date</span>
                  <span>{new Date(membership.endDate).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Payment History List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <h2 style={{ fontSize: "1.2rem", fontFamily: "var(--font-display)" }}>Billing History</h2>
            {payments.length > 0 ? (
              <div className="glass-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
                {payments.map((pmt) => (
                  <div key={pmt.id} className="flex-between" style={{
                    borderBottom: "1px solid var(--surface-border)",
                    paddingBottom: "12px",
                    alignItems: "center"
                  }}>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: "0.95rem" }}>₹{pmt.amount}</p>
                      <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "monospace" }}>
                        ID: {pmt.razorpayOrderId}
                      </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
                      <span className="badge" style={{
                        fontSize: "0.65rem",
                        background: pmt.status === "SUCCESS" ? "rgba(34, 197, 94, 0.15)" : "rgba(239, 68, 68, 0.15)",
                        color: pmt.status === "SUCCESS" ? "#4ADE80" : "#F87171",
                        borderColor: pmt.status === "SUCCESS" ? "rgba(34, 197, 94, 0.3)" : "rgba(239, 68, 68, 0.3)"
                      }}>
                        {pmt.status}
                      </span>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                        {new Date(pmt.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-card" style={{ padding: "40px 24px", textAlign: "center", color: "var(--text-secondary)" }}>
                <p>No billing records found.</p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="glass-card" style={{ padding: "60px 40px", textAlign: "center", maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}>
          <div style={{ display: "inline-flex", color: "#EF4444", marginBottom: "20px" }}>
            <AlertCircle size={48} />
          </div>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "12px", fontFamily: "var(--font-display)" }}>
            No Active Membership
          </h2>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: "30px", lineHeight: 1.6 }}>
            You haven't purchased a subscription plan yet. Subscribe to one of our Silver, Gold, or Platinum plans to activate your digital gym membership card.
          </p>
          <Link href="/#pricing" className="btn btn-primary">
            Explore Pricing Plans
          </Link>
        </div>
      )}
    </div>
  );
}
