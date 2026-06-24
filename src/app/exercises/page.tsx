import { db } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Search, Dumbbell, User, Award, BookOpen, Check } from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

export default async function ExercisesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; muscle?: string; equipment?: string }>;
}) {
  const params = await searchParams;
  const search = params.search || "";
  const muscle = params.muscle || "";
  const equipment = params.equipment || "";

  // Build prisma query filters
  const exercises = await db.exercise.findMany({
    where: {
      AND: [
        muscle ? { muscleGroup: { equals: muscle } } : {},
        equipment ? { equipment: { equals: equipment } } : {},
        search ? {
          OR: [
            { name: { contains: search } },
            { instructions: { contains: search } }
          ]
        } : {}
      ]
    },
    orderBy: { name: "asc" }
  });

  // Get filter lists dynamically or use defaults
  const muscleGroups = ["Chest", "Back", "Shoulders", "Arms", "Legs", "Core", "Full Body"];
  const equipmentTypes = ["Barbell", "Dumbbells", "Cables", "Machine", "Bodyweight", "Bar", "Weight", "Kettlebell"];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ padding: "60px 0" }}>
        <div className="container">
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h1 style={{ fontSize: "2.5rem", marginBottom: "16px", fontFamily: "var(--font-display)" }}>
              Exercise <span className="text-gradient">Library</span>
            </h1>
            <p style={{ color: "var(--text-secondary)", maxWidth: "600px", marginLeft: "auto", marginRight: "auto", marginBottom: "30px" }}>
              Explore step-by-step instructions, targets, and equipment specs for our official exercise catalog.
            </p>

            {/* Filter Panel Form */}
            <form method="GET" action="/exercises" style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              background: "rgba(255, 255, 255, 0.02)",
              border: "1px solid var(--surface-border)",
              borderRadius: "var(--border-radius-lg)",
              padding: "24px",
              maxWidth: "800px",
              margin: "0 auto"
            }}>
              <div style={{ display: "flex", gap: "12px", width: "100%", position: "relative" }}>
                <input
                  type="text"
                  name="search"
                  defaultValue={search}
                  placeholder="Search by exercise name or keyword..."
                  className="auth-input"
                  style={{ width: "100%", paddingLeft: "44px" }}
                />
                <Search size={18} color="var(--text-muted)" style={{ position: "absolute", left: "16px", top: "14px" }} />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="grid-cols-2">
                <div className="auth-input-group" style={{ marginBottom: 0 }}>
                  <label className="auth-label" style={{ fontSize: "0.75rem" }}>Muscle Group</label>
                  <select name="muscle" defaultValue={muscle} className="auth-input">
                    <option value="">All Muscles</option>
                    {muscleGroups.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>

                <div className="auth-input-group" style={{ marginBottom: 0 }}>
                  <label className="auth-label" style={{ fontSize: "0.75rem" }}>Equipment</label>
                  <select name="equipment" defaultValue={equipment} className="auth-input">
                    <option value="">All Equipment</option>
                    {equipmentTypes.map((eq) => (
                      <option key={eq} value={eq}>{eq}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
                <Link href="/exercises" className="btn btn-secondary" style={{ fontSize: "0.9rem", padding: "8px 20px" }}>
                  Clear Filters
                </Link>
                <button type="submit" className="btn btn-primary" style={{ fontSize: "0.9rem", padding: "8px 24px" }}>
                  Apply Filters
                </button>
              </div>
            </form>
          </div>

          {/* Exercises Grid */}
          {exercises.length > 0 ? (
            <div className="grid-cols-2">
              {exercises.map((ex) => {
                let parsedTips: string[] = [];
                try {
                  parsedTips = JSON.parse(ex.tips);
                } catch (e) {
                  parsedTips = [];
                }

                return (
                  <div key={ex.id} className="glass-card" style={{ padding: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
                    <div className="flex-between">
                      <div>
                        <h3 style={{ fontSize: "1.25rem", fontFamily: "var(--font-display)", marginBottom: "4px" }}>{ex.name}</h3>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <span className="badge badge-primary">{ex.muscleGroup}</span>
                          <span className="badge badge-accent">{ex.equipment}</span>
                        </div>
                      </div>
                      <span className="badge" style={{
                        background: "rgba(255,255,255,0.05)",
                        borderColor: "var(--surface-border)",
                        fontSize: "0.7rem",
                        color: "var(--text-secondary)"
                      }}>
                        {ex.difficulty}
                      </span>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
                        <strong>Instructions:</strong> {ex.instructions}
                      </p>
                    </div>

                    {parsedTips.length > 0 && (
                      <div style={{
                        background: "rgba(139, 92, 246, 0.03)",
                        border: "1px solid rgba(139, 92, 246, 0.1)",
                        borderRadius: "var(--border-radius-md)",
                        padding: "16px"
                      }}>
                        <p style={{ fontSize: "0.78rem", fontWeight: 700, textTransform: "uppercase", color: "var(--primary)", marginBottom: "8px", letterSpacing: "0.05em" }}>
                          Pro Tips
                        </p>
                        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px" }}>
                          {parsedTips.map((tip, idx) => (
                            <li key={idx} style={{ display: "flex", gap: "6px", fontSize: "0.82rem", color: "var(--text-secondary)" }}>
                              <Check size={12} color="var(--primary)" style={{ marginTop: "3px", flexShrink: 0 }} />
                              <span>{tip}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="glass-card" style={{ padding: "60px", textAlign: "center", maxWidth: "500px", margin: "0 auto" }}>
              <p style={{ color: "var(--text-secondary)" }}>No exercises found matching your filter selection.</p>
              <Link href="/exercises" className="btn btn-primary" style={{ marginTop: "20px" }}>
                Clear Filters
              </Link>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
