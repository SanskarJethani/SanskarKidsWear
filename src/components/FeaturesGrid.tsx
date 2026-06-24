import { ShoppingBag, Sparkles, Award, Scissors, Map } from "lucide-react";

export default function FeaturesGrid() {
  const features = [
    {
      icon: <Map size={24} color="var(--primary)" />,
      title: "Jaipur Outlets Access",
      desc: "Shop online or try offline. Visit any of our retail boutiques across prime locations in Jaipur for local collection previews."
    },
    {
      icon: <Sparkles size={24} color="var(--accent)" />,
      title: "Artisanal Sanganeri Prints",
      desc: "Authentic hand-block printed apparel crafted with natural dyes by skilled Jaipur artisans."
    },
    {
      icon: <Award size={24} color="var(--primary)" />,
      title: "100% Skin-Safe Fabrics",
      desc: "Pure organic Malmal and Khadi cotton fabrics curated specifically to protect soft and sensitive skin."
    },
    {
      icon: <Scissors size={24} color="var(--accent)" />,
      title: "Custom Tailored Fit",
      desc: "Get personalized fittings for your child by our master tailors, ensuring they never outgrow their comfort."
    }
  ];

  return (
    <section id="features" style={{ padding: "80px 0", borderTop: "1px solid var(--surface-border)" }}>
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <h2 style={{ fontSize: "2.25rem", marginBottom: "16px" }}>
            Why Shop with <span className="text-gradient">Sanskar Kids?</span>
          </h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "580px", marginLeft: "auto", marginRight: "auto" }}>
            We combine premium quality fabrics, exquisite designs, and kid-friendly comfort to offer an unmatched shopping experience.
          </p>
        </div>

        <div className="grid-cols-4">
          {features.map((f, idx) => (
            <div key={idx} className="glass-card" style={{
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "16px"
            }}>
              <div style={{
                background: "rgba(255, 255, 255, 0.04)",
                border: "1px solid var(--surface-border)",
                width: "48px",
                height: "48px",
                borderRadius: "10px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: "1.15rem", fontFamily: "var(--font-display)" }}>{f.title}</h3>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.5 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
