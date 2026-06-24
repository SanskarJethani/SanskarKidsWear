import { db } from "@/lib/db";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesGrid from "@/components/FeaturesGrid";
import Footer from "@/components/Footer";
import { Star, MapPin, Check, Sparkles } from "lucide-react";
import Link from "next/link";
import PricingSection from "@/components/PricingSection";

export const revalidate = 0; // Disable server caching for fresh DB checks

export default async function Home() {
  // Fetch active plans and gym locations from the database
  const plans = await db.plan.findMany({
    where: { active: true },
    orderBy: { price: "asc" }
  });

  const locations = await db.gymLocation.findMany({
    where: { active: true },
    take: 6
  });

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Father of 2, Mansarovar",
      quote: "The Jaipur Festive Box is worth every rupee. Having high-quality hand-block prints delivered directly to our doorstep takes the stress out of festival shopping!",
      rating: 5
    },
    {
      name: "Ananya Iyer",
      role: "Mother of 1, C-Scheme",
      quote: "Sanskar Kids completely transformed how I shop for my children. The custom styling and premium clothing options are amazing and yield style.",
      rating: 5
    },
    {
      name: "Vikram Malhotra",
      role: "Uncle, Raja Park",
      quote: "Incredible fabric quality! The organic cotton malmal shirts are super soft, keeping my nephew comfortable even in the peak Jaipur summer.",
      rating: 5
    }
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />
      
      <HeroSection />
      
      <FeaturesGrid />

      {/* Pricing / Plans Section */}
      <section id="pricing" style={{ padding: "80px 0", background: "rgba(255, 255, 255, 0.01)", borderTop: "1px solid var(--surface-border)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{ fontSize: "2.25rem", marginBottom: "16px" }}>
              Choose Your <span className="text-gradient">Subscription Box</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: "580px", marginLeft: "auto", marginRight: "auto" }}>
              Select a curated apparel box that matches your child's age and style. Upgrade, pause, or cancel anytime.
            </p>
          </div>

          <PricingSection plans={plans} />
        </div>
      </section>

      {/* Locations Preview Section */}
      <section id="locations" style={{ padding: "80px 0", borderTop: "1px solid var(--surface-border)" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "60px", flexWrap: "wrap", gap: "20px" }} className="flex-between">
            <div>
              <h2 style={{ fontSize: "2.25rem", marginBottom: "12px" }}>
                Our Jaipur <span className="text-gradient">Boutiques</span>
              </h2>
              <p style={{ color: "var(--text-secondary)", maxWidth: "500px" }}>
                Find a physical showroom near you. Explore trial rooms, custom tailors, and map directions.
              </p>
            </div>
            <Link href="/locations" className="btn btn-secondary" style={{ gap: "6px" }}>
              View All Outlets
            </Link>
          </div>

          <div className="grid-cols-3">
            {locations.map((loc) => {
              let parsedAmenities: string[] = [];
              try {
                parsedAmenities = JSON.parse(loc.amenities);
              } catch (e) {
                parsedAmenities = [];
              }

              return (
                <div key={loc.id} className="glass-card" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
                  <div style={{
                    height: "200px",
                    backgroundImage: `linear-gradient(to bottom, rgba(8,7,16,0.1), rgba(8,7,16,0.6)), url(${loc.imageUrl})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative"
                  }}>
                    <span className="badge badge-accent" style={{
                      position: "absolute",
                      top: "16px",
                      right: "16px",
                      background: "rgba(18, 14, 34, 0.8)",
                      backdropFilter: "blur(8px)"
                    }}>
                      <Star size={10} color="#EAB308" fill="#EAB308" style={{ marginRight: "4px" }} />
                      {loc.rating.toFixed(1)}
                    </span>
                  </div>
                  
                  <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "12px", flexGrow: 1 }}>
                    <h3 style={{ fontSize: "1.2rem", fontFamily: "var(--font-display)" }}>{loc.name}</h3>
                    <div style={{ display: "flex", gap: "6px", alignItems: "flex-start", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                      <MapPin size={14} color="var(--primary)" style={{ marginTop: "3px", flexShrink: 0 }} />
                      <span>{loc.address}, {loc.city}</span>
                    </div>

                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "8px" }}>
                      {parsedAmenities.slice(0, 3).map((amenity, idx) => (
                        <span key={idx} style={{
                          fontSize: "0.7rem",
                          background: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid var(--surface-border)",
                          padding: "2px 8px",
                          borderRadius: "4px",
                          color: "var(--text-secondary)"
                        }}>
                          {amenity}
                        </span>
                      ))}
                      {parsedAmenities.length > 3 && (
                        <span style={{ fontSize: "0.7rem", padding: "2px 8px", color: "var(--text-muted)" }}>
                          +{parsedAmenities.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Meet Our Founder Section */}
      <section id="founder" style={{ padding: "80px 0", borderTop: "1px solid var(--surface-border)" }}>
        <div className="container">
          <div className="grid-cols-2" style={{ alignItems: "center", gap: "60px" }}>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <div className="glass-card glow-pulse" style={{ 
                overflow: "hidden", 
                borderRadius: "var(--border-radius-lg)", 
                border: "2px solid var(--primary)",
                maxWidth: "340px",
                width: "100%",
                aspectRatio: "3/4"
              }}>
                <img 
                  src="/owner.jpg" 
                  alt="Sanskar - Founder of Sanskar Kids Cloth Shop" 
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                />
              </div>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div>
                <span className="badge badge-primary" style={{ marginBottom: "12px" }}>The Visionary Behind the Brand</span>
                <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-display)", marginBottom: "8px" }}>
                  Meet Our <span className="text-gradient">Founder</span>
                </h2>
                <h3 style={{ fontSize: "1.2rem", color: "var(--primary)", fontWeight: 600 }}>Sanskar</h3>
              </div>
              
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "1.05rem" }}>
                "As the founder of Sanskar Kids Cloth Shop, my goal has always been to celebrate Jaipur's rich printing heritage while providing absolute comfort to our little ones. We curate every single subscription box with skin-friendly cotton and artisanal handblock prints so that your children can enjoy their play hours with joy and style."
              </p>
              
              <div style={{ borderLeft: "3px solid var(--primary)", paddingLeft: "16px" }}>
                <p style={{ fontWeight: 600, color: "var(--text-primary)" }}>Sanskar</p>
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Owner & Chief Designer, Sanskar Kids Cloth Shop</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Carousel Section */}
      <section style={{ padding: "80px 0", background: "rgba(255, 255, 255, 0.01)", borderTop: "1px solid var(--surface-border)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{ fontSize: "2.25rem", marginBottom: "16px" }}>
              Stories From <span className="text-gradient">Our Community</span>
            </h2>
            <p style={{ color: "var(--text-secondary)", maxWidth: "580px", marginLeft: "auto", marginRight: "auto" }}>
              Hear how Sanskar Kids shoppers have upgraded their children's fashion with our premium clothing.
            </p>
          </div>

          <div className="grid-cols-3">
            {testimonials.map((t, idx) => (
              <div key={idx} className="glass-card card-gradient-accent" style={{ padding: "32px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div style={{ display: "flex", gap: "2px", marginBottom: "16px" }}>
                  {Array.from({ length: t.rating }).map((_, rIdx) => (
                    <Star key={rIdx} size={14} color="#EAB308" fill="#EAB308" />
                  ))}
                </div>
                <p style={{ color: "var(--text-primary)", fontSize: "0.95rem", fontStyle: "italic", lineHeight: 1.6, marginBottom: "24px" }}>
                  "{t.quote}"
                </p>
                <div style={{ marginTop: "auto", borderTop: "1px solid var(--surface-border)", paddingTop: "16px" }}>
                  <h4 style={{ fontSize: "0.95rem", fontFamily: "var(--font-display)" }}>{t.name}</h4>
                  <span style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
