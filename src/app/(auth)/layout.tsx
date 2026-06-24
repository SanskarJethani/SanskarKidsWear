import { Layers, Quote, CheckCircle } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="auth-split-container">
      {/* Left side branding block */}
      <div className="auth-left-branding">
        {/* Header Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ background: "var(--grad-primary)", padding: "8px", borderRadius: "10px", display: "flex" }}>
            <Layers size={20} color="#fff" />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.25rem", letterSpacing: "-0.02em" }}>
            SANSKAR KIDS<span className="text-gradient"> CLOTH SHOP</span>
          </span>
        </div>

        {/* Motivating Center Block */}
        <div className="glass-card" style={{ padding: "40px", marginTop: "auto", marginBottom: "auto", maxWidth: "480px" }}>
          <div style={{ color: "var(--accent)", marginBottom: "16px" }}>
            <Quote size={32} />
          </div>
          <p style={{ fontSize: "1.25rem", fontWeight: 500, lineHeight: 1.5, marginBottom: "20px", fontFamily: "var(--font-display)" }}>
            "The best clothes for kids are those that let them play freely while looking adorable and stylish."
          </p>
          <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            — Sanskar Kids Design Team
          </span>
        </div>

        {/* Statistics Footer */}
        <div style={{ display: "flex", gap: "40px" }}>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: 700, fontFamily: "var(--font-display)" }} className="text-gradient">25+</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textTransform: "uppercase", fontWeight: 600 }}>Locations</div>
          </div>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: 700, fontFamily: "var(--font-display)" }} className="text-gradient">50k+</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textTransform: "uppercase", fontWeight: 600 }}>Active Members</div>
          </div>
          <div>
            <div style={{ fontSize: "2rem", fontWeight: 700, fontFamily: "var(--font-display)" }} className="text-gradient">99.8%</div>
            <div style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textTransform: "uppercase", fontWeight: 600 }}>Satisfaction</div>
          </div>
        </div>
      </div>

      {/* Right side form */}
      <div className="auth-right-form">
        {children}
      </div>
    </div>
  );
}
