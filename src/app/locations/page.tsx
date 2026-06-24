import { db } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Star, MapPin, Phone, Mail, Search, Clock } from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

export default async function LocationsPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  const params = await searchParams;
  const query = params.query || "";

  // Query database with filter (case-insensitive contains where supported, SQLite contains is case-insensitive by default for ASCII)
  const locations = await db.gymLocation.findMany({
    where: {
      active: true,
      OR: [
        { city: { contains: query } },
        { state: { contains: query } },
        { name: { contains: query } },
      ],
    },
  });

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ padding: "60px 0" }}>
        <div className="container">
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h1 style={{ fontSize: "2.5rem", marginBottom: "16px", fontFamily: "var(--font-display)" }}>
              Find Your <span className="text-gradient">Sanskar Kids Cloth Shop</span>
            </h1>
            <p style={{ color: "var(--text-secondary)", maxWidth: "600px", marginLeft: "auto", marginRight: "auto", marginBottom: "30px" }}>
              Explore our 25+ premium franchise outlet locations across major cities in India.
            </p>

            {/* Server-Side Search Form */}
            <form method="GET" action="/locations" style={{
              display: "flex",
              maxWidth: "500px",
              margin: "0 auto",
              gap: "10px",
              position: "relative"
            }}>
              <input
                type="text"
                name="query"
                defaultValue={query}
                placeholder="Search by city, state, or name..."
                className="auth-input"
                style={{ width: "100%", paddingLeft: "44px" }}
              />
              <Search size={18} color="var(--text-muted)" style={{ position: "absolute", left: "16px", top: "14px" }} />
              <button type="submit" className="btn btn-primary" style={{ padding: "0 24px" }}>
                Search
              </button>
            </form>
          </div>

          {/* Results Grid */}
          {locations.length > 0 ? (
            <div className="grid-cols-3">
              {locations.map((loc) => {
                let parsedAmenities: string[] = [];
                try {
                  parsedAmenities = JSON.parse(loc.amenities);
                } catch (e) {
                  parsedAmenities = [];
                }

                return (
                  <div key={loc.id} className="glass-card" style={{
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    height: "100%"
                  }}>
                    <div style={{
                      height: "220px",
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

                    <div style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "16px", flexGrow: 1 }}>
                      <h3 style={{ fontSize: "1.3rem", fontFamily: "var(--font-display)" }}>{loc.name}</h3>
                      
                      <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                        <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                          <MapPin size={14} color="var(--primary)" style={{ marginTop: "2px", flexShrink: 0 }} />
                          <span>{loc.address}, {loc.city}, {loc.state}</span>
                        </div>
                        {loc.phone && (
                          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                            <Phone size={14} color="var(--primary)" style={{ flexShrink: 0 }} />
                            <span>{loc.phone}</span>
                          </div>
                        )}
                        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                          <Clock size={14} color="var(--primary)" style={{ flexShrink: 0 }} />
                          <span>{loc.timings}</span>
                        </div>
                      </div>

                      {/* Amenities */}
                      <div style={{ marginTop: "auto", paddingTop: "20px", borderTop: "1px solid var(--surface-border)" }}>
                        <p style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "10px", letterSpacing: "0.05em" }}>
                          Amenities Available
                        </p>
                        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                          {parsedAmenities.map((amenity, idx) => (
                            <span key={idx} style={{
                              fontSize: "0.7rem",
                              background: "rgba(255, 255, 255, 0.04)",
                              border: "1px solid var(--surface-border)",
                              padding: "2px 8px",
                              borderRadius: "4px",
                              color: "var(--text-secondary)"
                            }}>
                              {amenity}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="glass-card" style={{ padding: "60px", textAlign: "center", maxWidth: "500px", margin: "0 auto" }}>
              <p style={{ color: "var(--text-secondary)" }}>No gym locations found matching your search query.</p>
              <Link href="/locations" className="btn btn-primary" style={{ marginTop: "20px" }}>
                Clear Search
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
