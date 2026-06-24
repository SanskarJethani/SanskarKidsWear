import Link from "next/link";
import { Layers, Instagram, Twitter, Youtube, Facebook, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer style={{
      borderTop: "1px solid var(--surface-border)",
      backgroundColor: "rgba(8, 7, 16, 0.4)",
      padding: "60px 0 40px",
      marginTop: "auto"
    }}>
      <div className="container">
        <div className="grid-cols-4" style={{ marginBottom: "40px" }}>
          {/* Logo & Brand Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ background: "var(--grad-primary)", padding: "8px", borderRadius: "10px", display: "flex" }}>
                <Layers size={18} color="#fff" />
              </div>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.2rem", letterSpacing: "-0.02em" }}>
                SANSKAR KIDS<span className="text-gradient"> CLOTH SHOP</span>
              </span>
            </Link>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.85rem", lineHeight: 1.6 }}>
              Premium kids clothing brand. Exquisite styles, unmatched quality.
            </p>
            <div style={{ display: "flex", gap: "12px" }}>
              <a href="#" aria-label="Instagram" style={{ color: "var(--text-secondary)" }}><Instagram size={18} /></a>
              <a href="#" aria-label="Twitter" style={{ color: "var(--text-secondary)" }}><Twitter size={18} /></a>
              <a href="#" aria-label="YouTube" style={{ color: "var(--text-secondary)" }}><Youtube size={18} /></a>
              <a href="#" aria-label="Facebook" style={{ color: "var(--text-secondary)" }}><Facebook size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <h4 style={{ fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-primary)" }}>Quick Links</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              <Link href="/#features">Benefits</Link>
              <Link href="/#locations">Locations</Link>
              <Link href="/#pricing">Pricing Plans</Link>
              <Link href="/login">Get Started</Link>
            </div>
          </div>

          {/* Contact Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <h4 style={{ fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-primary)" }}>Contact</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <Phone size={14} color="var(--primary)" />
                <span>+91 98765 43210</span>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <Mail size={14} color="var(--primary)" />
                <span>support@sanskarkids.com</span>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                <MapPin size={14} color="var(--primary)" style={{ marginTop: "2px" }} />
                <span>Bandra West, Mumbai, MH, India</span>
              </div>
            </div>
          </div>

          {/* Timings */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <h4 style={{ fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-primary)" }}>Franchise Timings</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
              <p>Monday - Saturday:</p>
              <p style={{ color: "var(--text-primary)", fontWeight: 500 }}>06:00 AM - 10:00 PM</p>
              <p>Sunday:</p>
              <p style={{ color: "var(--text-primary)", fontWeight: 500 }}>08:00 AM - 08:00 PM</p>
            </div>
          </div>
        </div>

        {/* Lower Footer */}
        <div style={{
          borderTop: "1px solid var(--surface-border)",
          paddingTop: "24px",
          display: "flex",
          justifyContent: "between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          color: "var(--text-muted)",
          fontSize: "0.8rem"
        }} className="flex-between">
          <span>© 2026 Sanskar Kids Cloth Shop. All rights reserved.</span>
          <div style={{ display: "flex", gap: "20px" }}>
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
