"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { Layers, Menu, X, LogOut, User } from "lucide-react";

export default function Navbar() {
  const { data: session, status } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav style={{
      position: "sticky",
      top: 0,
      zIndex: 100,
      background: "rgba(8, 7, 16, 0.75)",
      backdropFilter: "var(--glass-blur)",
      WebkitBackdropFilter: "var(--glass-blur)",
      borderBottom: "1px solid var(--surface-border)",
      padding: "16px 0",
      transition: "background var(--transition-fast)"
    }}>
      <div className="container flex-between" style={{ position: "relative" }}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ background: "var(--grad-primary)", padding: "8px", borderRadius: "10px", display: "flex" }}>
            <Layers size={18} color="#fff" />
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "1.2rem", letterSpacing: "-0.02em" }}>
            SANSKAR KIDS<span className="text-gradient"> CLOTH SHOP</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div style={{ display: "none" }} className="desktop-nav-links">
          <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
            <Link href="/#features" style={{ fontSize: "0.95rem", color: "var(--text-secondary)", fontWeight: 500 }} onMouseOver={(e) => e.currentTarget.style.color = "var(--text-primary)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-secondary)"}>Benefits</Link>
            <Link href="/#locations" style={{ fontSize: "0.95rem", color: "var(--text-secondary)", fontWeight: 500 }} onMouseOver={(e) => e.currentTarget.style.color = "var(--text-primary)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-secondary)"}>Locations</Link>
            <Link href="/#pricing" style={{ fontSize: "0.95rem", color: "var(--text-secondary)", fontWeight: 500 }} onMouseOver={(e) => e.currentTarget.style.color = "var(--text-primary)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-secondary)"}>Pricing</Link>
            
            {status === "authenticated" ? (
              <>
                <Link href="/dashboard" style={{ fontSize: "0.95rem", color: "var(--text-secondary)", fontWeight: 500 }} onMouseOver={(e) => e.currentTarget.style.color = "var(--text-primary)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-secondary)"}>Dashboard</Link>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", borderLeft: "1px solid var(--surface-border)", paddingLeft: "20px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.9rem", color: "var(--text-primary)" }}>
                    <User size={14} color="var(--primary)" />
                    <span>{session.user?.name || "Member"}</span>
                  </div>
                  <button onClick={() => signOut()} className="btn btn-secondary" style={{ padding: "6px 12px", fontSize: "0.85rem", gap: "4px" }}>
                    <LogOut size={12} /> Log Out
                  </button>
                </div>
              </>
            ) : (
              <Link href="/login" className="btn btn-primary" style={{ fontSize: "0.9rem", padding: "8px 16px" }}>
                Get Started
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Toggle Button */}
        <button onClick={toggleMenu} style={{
          display: "block",
          background: "none",
          border: "none",
          cursor: "pointer",
          color: "var(--text-primary)"
        }} className="mobile-toggle-btn">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div style={{
            position: "absolute",
            top: "100%",
            left: "20px",
            right: "20px",
            background: "rgba(18, 14, 34, 0.95)",
            backdropFilter: "blur(20px)",
            borderRadius: "var(--border-radius-lg)",
            border: "1px solid var(--surface-border)",
            padding: "24px",
            marginTop: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            zIndex: 101,
            boxShadow: "var(--glass-shadow)"
          }}>
            <Link href="/#features" onClick={toggleMenu} style={{ color: "var(--text-secondary)", fontWeight: 500 }}>Benefits</Link>
            <Link href="/#locations" onClick={toggleMenu} style={{ color: "var(--text-secondary)", fontWeight: 500 }}>Locations</Link>
            <Link href="/#pricing" onClick={toggleMenu} style={{ color: "var(--text-secondary)", fontWeight: 500 }}>Pricing</Link>
            
            {status === "authenticated" ? (
              <>
                <Link href="/dashboard" onClick={toggleMenu} style={{ color: "var(--text-secondary)", fontWeight: 500 }}>Dashboard</Link>
                <div style={{ borderTop: "1px solid var(--surface-border)", paddingTop: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span style={{ fontSize: "0.9rem", color: "var(--text-primary)" }}>Logged in as: {session.user?.name}</span>
                  <button onClick={() => { signOut(); toggleMenu(); }} className="btn btn-secondary" style={{ width: "100%" }}>
                    Log Out
                  </button>
                </div>
              </>
            ) : (
              <Link href="/login" onClick={toggleMenu} className="btn btn-primary" style={{ width: "100%" }}>
                Get Started
              </Link>
            )}
          </div>
        )}
      </div>

      <style jsx global>{`
        @media (min-width: 768px) {
          .desktop-nav-links {
            display: block !important;
          }
          .mobile-toggle-btn {
            display: none !important;
          }
        }
      `}</style>
    </nav>
  );
}
