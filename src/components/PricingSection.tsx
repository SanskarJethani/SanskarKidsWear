"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Check, Sparkles, AlertTriangle, ShieldCheck, X } from "lucide-react";

interface Plan {
  id: string;
  name: string;
  slug: string;
  price: number;
  duration: number;
  tier: string;
  description: string | null;
  features: string;
  popular: boolean;
  active: boolean;
}

export default function PricingSection({ plans }: { plans: Plan[] }) {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [loadingPlanId, setLoadingPlanId] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [orderData, setOrderData] = useState<any>(null);
  const [showSimulator, setShowSimulator] = useState(false);
  const [simulationLoading, setSimulationLoading] = useState(false);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleSelectPlan = async (plan: Plan) => {
    if (status !== "authenticated") {
      router.push(`/login?callbackUrl=/#pricing&plan=${plan.slug}`);
      return;
    }

    setLoadingPlanId(plan.id);
    setSelectedPlan(plan);

    try {
      const res = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId: plan.id })
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Failed to create order");
        setLoadingPlanId(null);
        return;
      }

      setOrderData(data);

      if (data.isMock) {
        // Open Simulator Overlay Modal
        setShowSimulator(true);
      } else {
        // Open Real Razorpay Widget
        const loaded = await loadRazorpayScript();
        if (!loaded) {
          alert("Failed to load payment gateway SDK");
          setLoadingPlanId(null);
          return;
        }

        const options = {
          key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
          amount: data.amount,
          currency: data.currency,
          name: "Sanskar Kids Cloth Shop",
          description: `Subscription to ${plan.name}`,
          order_id: data.id,
          handler: async function (response: any) {
            const verifyRes = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                planId: plan.id
              })
            });

            if (verifyRes.ok) {
              router.push("/dashboard");
              router.refresh();
            } else {
              alert("Payment verification failed. Please contact support.");
            }
          },
          theme: {
            color: "#E07A5F"
          }
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred starting checkout");
    } finally {
      setLoadingPlanId(null);
    }
  };

  const handleSimulateSuccess = async () => {
    if (!selectedPlan || !orderData) return;
    setSimulationLoading(true);

    try {
      const res = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          razorpayOrderId: orderData.id,
          razorpayPaymentId: "pay_mock_success_123",
          razorpaySignature: "mock_signature",
          planId: selectedPlan.id
        })
      });

      const data = await res.json();

      if (res.ok) {
        setShowSimulator(false);
        router.push("/dashboard");
        router.refresh();
      } else {
        alert(data.error || "Simulation failed");
      }
    } catch (err) {
      console.error(err);
      alert("Simulation error occurred");
    } finally {
      setSimulationLoading(false);
    }
  };

  return (
    <div className="grid-cols-3" style={{ alignItems: "stretch" }}>
      {plans.map((plan) => {
        let parsedFeatures: string[] = [];
        try {
          parsedFeatures = JSON.parse(plan.features);
        } catch (e) {
          parsedFeatures = [];
        }

        const isPopular = plan.popular;
        const isLoading = loadingPlanId === plan.id;

        return (
          <div key={plan.id} className={`glass-card ${isPopular ? "glow-pulse card-gradient-primary" : ""}`} style={{
            padding: "40px 32px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
            border: isPopular ? "1px solid var(--primary)" : "1px solid var(--surface-border)"
          }}>
            {isPopular && (
              <span className="badge badge-primary" style={{
                position: "absolute",
                top: "-12px",
                right: "32px",
                background: "var(--grad-primary)",
                color: "#fff"
              }}>
                Most Popular
              </span>
            )}

            <div>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "8px", fontFamily: "var(--font-display)" }}>{plan.name}</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", marginBottom: "24px", minHeight: "40px" }}>
                {plan.description}
              </p>

              <div style={{ display: "flex", alignItems: "baseline", marginBottom: "30px" }}>
                <span style={{ fontSize: "2.5rem", fontWeight: 800, fontFamily: "var(--font-display)" }}>₹{plan.price}</span>
                <span style={{ color: "var(--text-secondary)", marginLeft: "4px" }}>/mo</span>
              </div>

              <div style={{ borderTop: "1px solid var(--surface-border)", paddingTop: "24px", marginBottom: "30px" }}>
                <p style={{ fontSize: "0.85rem", fontWeight: 700, textTransform: "uppercase", color: "var(--text-secondary)", marginBottom: "16px", letterSpacing: "0.05em" }}>
                  What's Included
                </p>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px" }}>
                  {parsedFeatures.map((feat, idx) => (
                    <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "0.9rem", color: "var(--text-primary)" }}>
                      <Check size={16} color="var(--primary)" style={{ marginTop: "3px", flexShrink: 0 }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => handleSelectPlan(plan)}
              className={`btn ${isPopular ? "btn-primary" : "btn-secondary"}`}
              style={{ width: "100%", padding: "12px" }}
              disabled={isLoading}
            >
              {isLoading ? "Starting checkout..." : "Select Plan"}
            </button>
          </div>
        );
      })}

      {/* Glassmorphic Sandbox Checkout Simulator Modal */}
      {showSimulator && selectedPlan && orderData && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(8, 7, 16, 0.7)",
          backdropFilter: "blur(12px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "20px"
        }}>
          <div className="glass-card card-gradient-accent glow-pulse" style={{
            maxWidth: "480px",
            width: "100%",
            padding: "40px",
            position: "relative",
            border: "1px solid var(--accent)",
            animation: "float 6s ease-in-out infinite"
          }}>
            <button
              onClick={() => setShowSimulator(false)}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--text-secondary)"
              }}
            >
              <X size={20} />
            </button>

            <div style={{ textAlign: "center", marginBottom: "30px" }}>
              <div style={{ display: "inline-flex", background: "rgba(6, 182, 212, 0.15)", padding: "12px", borderRadius: "50%", marginBottom: "16px", color: "var(--accent)" }}>
                <ShieldCheck size={32} />
              </div>
              <h3 style={{ fontSize: "1.5rem", marginBottom: "8px", fontFamily: "var(--font-display)" }}>
                Sandbox Payment Simulator
              </h3>
              <span className="badge badge-accent">Development Mode</span>
            </div>

            <div style={{
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid var(--surface-border)",
              borderRadius: "var(--border-radius-md)",
              padding: "20px",
              marginBottom: "30px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              fontSize: "0.9rem"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between" }} className="flex-between">
                <span style={{ color: "var(--text-secondary)" }}>Plan Selected</span>
                <strong style={{ color: "var(--text-primary)" }}>{selectedPlan.name}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }} className="flex-between">
                <span style={{ color: "var(--text-secondary)" }}>Price</span>
                <strong style={{ color: "var(--text-primary)" }}>₹{selectedPlan.price}</strong>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }} className="flex-between">
                <span style={{ color: "var(--text-secondary)" }}>Mock Order ID</span>
                <code style={{ color: "var(--accent)", fontSize: "0.8rem" }}>{orderData.id}</code>
              </div>
            </div>

            <div style={{ display: "flex", gap: "16px" }}>
              <button
                onClick={handleSimulateSuccess}
                className="btn btn-primary"
                style={{ flex: 1, padding: "12px", background: "var(--grad-accent)" }}
                disabled={simulationLoading}
              >
                {simulationLoading ? "Simulating..." : "Simulate Success"}
              </button>
              <button
                onClick={() => setShowSimulator(false)}
                className="btn btn-secondary"
                style={{ flex: 0.8, padding: "12px" }}
                disabled={simulationLoading}
              >
                Cancel
              </button>
            </div>

            <p style={{
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              textAlign: "center",
              marginTop: "20px",
              lineHeight: 1.4
            }}>
              This is a sandbox simulator overlay triggered because no valid Razorpay Credentials were found. No actual money will be charged.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
