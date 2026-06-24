import { db } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { notFound } from "next/navigation";
import { Clock, Flame, Dumbbell, Award, ArrowLeft, CheckCircle } from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function WorkoutDetailPage({ params }: PageProps) {
  const { id } = await params;

  // Fetch workout plan with related exercises via junction
  const plan = await db.workoutPlan.findUnique({
    where: { id },
    include: {
      exercises: {
        include: {
          exercise: true
        }
      }
    }
  });

  if (!plan) {
    notFound();
  }

  // Sort exercises by the 'order' field in code to ensure sequential listing
  const sortedExercises = [...plan.exercises].sort((a, b) => a.order - b.order);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ padding: "60px 0" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          {/* Back Button */}
          <Link href="/workouts" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "var(--text-secondary)",
            fontSize: "0.9rem",
            marginBottom: "30px"
          }} onMouseOver={(e) => e.currentTarget.style.color = "var(--text-primary)"} onMouseOut={(e) => e.currentTarget.style.color = "var(--text-secondary)"}>
            <ArrowLeft size={16} /> Back to Workout Plans
          </Link>

          {/* Plan Header Card */}
          <div className="glass-card card-gradient-primary" style={{ padding: "40px", marginBottom: "40px" }}>
            <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
              <span className="badge badge-primary">{plan.category}</span>
              <span className="badge badge-accent">{plan.difficulty}</span>
            </div>
            <h1 style={{ fontSize: "2.25rem", marginBottom: "12px", fontFamily: "var(--font-display)" }}>{plan.name}</h1>
            <p style={{ color: "var(--text-secondary)", fontSize: "1rem", lineHeight: 1.6, marginBottom: "30px" }}>
              {plan.description}
            </p>

            <div style={{ display: "flex", gap: "30px", fontSize: "0.95rem", color: "var(--text-primary)", borderTop: "1px solid var(--surface-border)", paddingTop: "24px" }}>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <Clock size={18} color="var(--primary)" />
                <div>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", textTransform: "uppercase" }}>Duration</p>
                  <strong>{plan.duration} mins</strong>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <Flame size={18} color="#EF4444" />
                <div>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", textTransform: "uppercase" }}>Est. Burn</p>
                  <strong>{plan.calories} kcal</strong>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <Dumbbell size={18} color="var(--accent)" />
                <div>
                  <p style={{ fontSize: "0.75rem", color: "var(--text-secondary)", textTransform: "uppercase" }}>Exercises</p>
                  <strong>{plan.exercises.length} Movements</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Exercises List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 style={{ fontSize: "1.5rem", fontFamily: "var(--font-display)", marginBottom: "8px" }}>
              Exercise Schedule
            </h2>

            {sortedExercises.map((wpEx, index) => {
              let parsedTips: string[] = [];
              try {
                parsedTips = JSON.parse(wpEx.exercise.tips);
              } catch (e) {
                parsedTips = [];
              }

              return (
                <div key={wpEx.id} className="glass-card grid-cols-1" style={{ padding: "30px", display: "flex", gap: "24px" }}>
                  <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
                    {/* Index Circle */}
                    <div style={{
                      background: "var(--grad-primary)",
                      color: "#fff",
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                      flexShrink: 0
                    }} className="flex-row-center">
                      {index + 1}
                    </div>

                    <div style={{ flexGrow: 1 }}>
                      {/* Name & Badges */}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px", marginBottom: "12px" }} className="flex-between">
                        <div>
                          <h3 style={{ fontSize: "1.2rem", fontFamily: "var(--font-display)", marginBottom: "4px" }}>
                            {wpEx.exercise.name}
                          </h3>
                          <div style={{ display: "flex", gap: "6px" }}>
                            <span className="badge badge-primary" style={{ fontSize: "0.65rem", padding: "2px 8px" }}>{wpEx.exercise.muscleGroup}</span>
                            <span className="badge badge-accent" style={{ fontSize: "0.65rem", padding: "2px 8px" }}>{wpEx.exercise.equipment}</span>
                          </div>
                        </div>

                        {/* Sets & Reps Info Box */}
                        <div className="glass-card" style={{
                          background: "rgba(255,255,255,0.03)",
                          padding: "10px 20px",
                          borderRadius: "8px",
                          display: "flex",
                          gap: "20px",
                          fontSize: "0.85rem",
                          textAlign: "center"
                        }}>
                          <div>
                            <p style={{ color: "var(--text-secondary)", fontSize: "0.7rem", textTransform: "uppercase" }}>Sets</p>
                            <strong>{wpEx.sets}</strong>
                          </div>
                          <div>
                            <p style={{ color: "var(--text-secondary)", fontSize: "0.7rem", textTransform: "uppercase" }}>Reps</p>
                            <strong>{wpEx.reps}</strong>
                          </div>
                          <div>
                            <p style={{ color: "var(--text-secondary)", fontSize: "0.7rem", textTransform: "uppercase" }}>Rest</p>
                            <strong>{wpEx.restSeconds}s</strong>
                          </div>
                        </div>
                      </div>

                      {/* Instructions */}
                      <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: "16px" }}>
                        <strong>Form Instructions:</strong> {wpEx.exercise.instructions}
                      </p>

                      {/* Tips */}
                      {parsedTips.length > 0 && (
                        <div style={{
                          background: "rgba(255, 255, 255, 0.02)",
                          border: "1px solid var(--surface-border)",
                          borderRadius: "8px",
                          padding: "16px"
                        }}>
                          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "6px" }}>
                            {parsedTips.map((tip, tIdx) => (
                              <li key={tIdx} style={{ display: "flex", gap: "8px", fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                                <CheckCircle size={14} color="var(--primary)" style={{ marginTop: "2px", flexShrink: 0 }} />
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
