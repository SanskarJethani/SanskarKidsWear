"use client";

import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Sparkles, ArrowRight, Lock, Mail } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const tempErrors: { email?: string; password?: string } = {};
    if (!email) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!password) {
      tempErrors.password = "Password is required";
    } else if (password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});

    try {
      const res = await signIn("credentials", {
        redirect: false,
        email,
        password,
        callbackUrl,
      });

      if (res?.error) {
        setErrors({ form: res.error || "Invalid email or password" });
      } else {
        router.push(callbackUrl);
        router.refresh();
      }
    } catch (err) {
      setErrors({ form: "An unexpected error occurred. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card auth-form-card">
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <span className="badge badge-primary" style={{ gap: "4px", marginBottom: "12px" }}>
          <Sparkles size={10} /> Welcome Back
        </span>
        <h2 style={{ fontSize: "1.75rem", marginBottom: "8px" }}>Member Sign In</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          Access your training dashboard and schedules
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        {errors.form && (
          <div style={{
            background: "rgba(239, 68, 68, 0.1)",
            border: "1px solid rgba(239, 68, 68, 0.2)",
            color: "#EF4444",
            padding: "12px",
            borderRadius: "var(--border-radius-md)",
            fontSize: "0.85rem",
            marginBottom: "20px",
            textAlign: "center"
          }}>
            {errors.form}
          </div>
        )}

        <div className="auth-input-group">
          <label className="auth-label">Email Address</label>
          <div style={{ position: "relative" }}>
            <Mail size={16} color="var(--text-muted)" style={{ position: "absolute", left: "14px", top: "15px" }} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`auth-input ${errors.email ? "auth-input-error" : ""}`}
              placeholder="name@franchise.com"
              style={{ width: "100%", paddingLeft: "42px" }}
            />
          </div>
          {errors.email && <span className="auth-error-text">{errors.email}</span>}
        </div>

        <div className="auth-input-group" style={{ marginBottom: "30px" }}>
          <label className="auth-label">Password</label>
          <div style={{ position: "relative" }}>
            <Lock size={16} color="var(--text-muted)" style={{ position: "absolute", left: "14px", top: "15px" }} />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`auth-input ${errors.password ? "auth-input-error" : ""}`}
              placeholder="••••••••"
              style={{ width: "100%", paddingLeft: "42px" }}
            />
          </div>
          {errors.password && <span className="auth-error-text">{errors.password}</span>}
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: "100%", padding: "12px", marginBottom: "20px" }}
          disabled={loading}
        >
          {loading ? "Authenticating..." : "Sign In"} <ArrowRight size={16} />
        </button>
      </form>

      <div style={{ textAlign: "center", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
        New to the gym?{" "}
        <Link href="/register" style={{ color: "var(--primary)", fontWeight: 600 }}>
          Create an Account
        </Link>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="glass-card auth-form-card" style={{ textAlign: "center", padding: "40px" }}>
        <p style={{ color: "var(--text-secondary)" }}>Loading session details...</p>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
