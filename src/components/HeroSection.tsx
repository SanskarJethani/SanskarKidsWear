"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Generate deterministic particles client-side only
  const particles = mounted
    ? Array.from({ length: 15 }).map((_, idx) => ({
        id: idx,
        top: `${(idx * 7) % 100}%`,
        left: `${(idx * 13) % 100}%`,
        size: `${5 + (idx % 4) * 4}px`,
        delay: `${(idx % 3) * 1.5}s`,
        duration: `${8 + (idx % 5) * 3}s`,
        opacity: 0.1 + (idx % 3) * 0.1,
      }))
    : [];

  return (
    <section style={{
      position: "relative",
      padding: "120px 0 100px",
      overflow: "hidden",
      textAlign: "center"
    }}>
      {/* Decorative Particles (Hydration Mismatch Shielded) */}
      {mounted && particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: "var(--primary)",
            opacity: p.opacity,
            pointerEvents: "none",
            animation: `float ${p.duration} ease-in-out infinite alternate`,
            animationDelay: p.delay
          }}
        />
      ))}

      {/* Hero Content */}
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="animate-float" style={{ display: "inline-flex", marginBottom: "24px" }}>
          <span className="badge badge-primary" style={{ gap: "6px" }}>
            <Sparkles size={12} /> Handcrafted Kids Wear from Jaipur
          </span>
        </div>
        
        <h1 style={{
          fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
          lineHeight: 1.1,
          marginBottom: "24px",
          maxWidth: "950px",
          marginLeft: "auto",
          marginRight: "auto",
          fontFamily: "var(--font-display)",
          fontWeight: 800
        }}>
          Artisanal Elegance. <br />
          <span className="text-gradient">Made for Little Adventures.</span>
        </h1>
        
        <p style={{
          color: "var(--text-secondary)",
          fontSize: "clamp(1rem, 2vw, 1.25rem)",
          maxWidth: "640px",
          marginLeft: "auto",
          marginRight: "auto",
          marginBottom: "48px",
          lineHeight: 1.6
        }}>
          Discover Jaipur's finest heritage cotton clothing, handblock printed ethnic wear, and designer dress boxes for children aged 0 to 12 years.
        </p>

        <div style={{
          display: "flex",
          gap: "16px",
          justifyContent: "center",
          flexWrap: "wrap"
        }}>
          <Link href="/#pricing" className="btn btn-primary btn-lg" style={{ gap: "8px" }}>
            Explore Collections <ArrowRight size={18} />
          </Link>
          <Link href="/#locations" className="btn btn-secondary btn-lg">
            Find Our Outlets
          </Link>
        </div>
      </div>
    </section>
  );
}
