"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Sparkles, ArrowRight, User, Mail, Lock, Phone, MapPin } from "lucide-react";

const CITIES = [
  "Mumbai", "Delhi", "Bengaluru", "Pune", "Hyderabad", "Chennai", 
  "Ahmedabad", "Kolkata", "Gurugram", "Noida", "Lucknow", "Chandigarh", "Jaipur"
];

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Mumbai");

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!name) tempErrors.name = "Name is required";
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
    if (phone && !/^\+?[0-9]{10,14}$/.test(phone.replace(/\s+/g, ""))) {
      tempErrors.phone = "Please enter a valid phone number";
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
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
          phone: phone || undefined,
          city,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors({ form: data.error || "Failed to register. Please try again." });
      } else {
        // Redirect to login page
        router.push("/login?registered=true");
      }
    } catch (err) {
      setErrors({ form: "An unexpected error occurred. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card auth-form-card" style={{ maxWidth: "480px" }}>
      <div style={{ textAlign: "center", marginBottom: "24px" }}>
        <span className="badge badge-accent" style={{ gap: "4px", marginBottom: "12px" }}>
          <Sparkles size={10} /> Get Started
        </span>
        <h2 style={{ fontSize: "1.75rem", marginBottom: "8px" }}>Join the Franchise</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
          Create an account and start tracking your fitness goals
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
          <label className="auth-label">Full Name</label>
          <div style={{ position: "relative" }}>
            <User size={16} color="var(--text-muted)" style={{ position: "absolute", left: "14px", top: "15px" }} />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`auth-input ${errors.name ? "auth-input-error" : ""}`}
              placeholder="John Doe"
              style={{ width: "100%", paddingLeft: "42px" }}
            />
          </div>
          {errors.name && <span className="auth-error-text">{errors.name}</span>}
        </div>

        <div className="auth-input-group">
          <label className="auth-label">Email Address</label>
          <div style={{ position: "relative" }}>
            <Mail size={16} color="var(--text-muted)" style={{ position: "absolute", left: "14px", top: "15px" }} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`auth-input ${errors.email ? "auth-input-error" : ""}`}
              placeholder="name@example.com"
              style={{ width: "100%", paddingLeft: "42px" }}
            />
          </div>
          {errors.email && <span className="auth-error-text">{errors.email}</span>}
        </div>

        <div className="auth-input-group">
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

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" }}>
          <div className="auth-input-group" style={{ marginBottom: 0 }}>
            <label className="auth-label">Phone Number</label>
            <div style={{ position: "relative" }}>
              <Phone size={16} color="var(--text-muted)" style={{ position: "absolute", left: "14px", top: "15px" }} />
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className={`auth-input ${errors.phone ? "auth-input-error" : ""}`}
                placeholder="9876543210"
                style={{ width: "100%", paddingLeft: "42px" }}
              />
            </div>
            {errors.phone && <span className="auth-error-text">{errors.phone}</span>}
          </div>

          <div className="auth-input-group" style={{ marginBottom: 0 }}>
            <label className="auth-label">Preferred City</label>
            <div style={{ position: "relative" }}>
              <MapPin size={16} color="var(--text-muted)" style={{ position: "absolute", left: "14px", top: "15px" }} />
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="auth-input"
                style={{ width: "100%", paddingLeft: "42px", appearance: "none" }}
              >
                {CITIES.map((c) => (
                  <option key={c} value={c} style={{ background: "#120E22" }}>{c}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: "100%", padding: "12px", marginBottom: "16px" }}
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Create Account"} <ArrowRight size={16} />
        </button>
      </form>

      <div style={{ textAlign: "center", fontSize: "0.9rem", color: "var(--text-secondary)" }}>
        Already have an account?{" "}
        <Link href="/login" style={{ color: "var(--primary)", fontWeight: 600 }}>
          Sign In
        </Link>
      </div>
    </div>
  );
}
