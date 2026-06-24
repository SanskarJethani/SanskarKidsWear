import { db } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Play, Flame, Clock, Award, Dumbbell } from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

export default async function WorkoutsPage() {
  const workoutPlans = await db.workoutPlan.findMany({
    orderBy: { name: "asc" }
  });

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar />

      <main style={{ padding: "60px 0" }}>
        <div className="container">
          {/* Header */}
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <h1 style={{ fontSize: "2.5rem", marginBottom: "16px", fontFamily: "var(--font-display)" }}>
              Training <span className="text-gradient">Workout Plans</span>
            </h1>
            <p style={{ color: "var(--text-secondary)", maxWidth: "600px", marginLeft: "auto", marginRight: "auto" }}>
              Explore official curated training structures designed by our coaches to maximize hypertrophy, conditioning, and strength.
            </p>
          </div>

          {/* Catalog Grid */}
          <div className="grid-cols-3">
            {workoutPlans.map((plan) => (
              <div key={plan.id} className="glass-card" style={{
                padding: "32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%"
              }}>
                <div>
                  <div className="flex-between" style={{ marginBottom: "20px" }}>
                    <span className="badge badge-primary">{plan.category}</span>
                    <span className="badge" style={{
                      background: "rgba(255,255,255,0.05)",
                      borderColor: "var(--surface-border)",
                      fontSize: "0.7rem",
                      color: "var(--text-secondary)"
                    }}>{plan.difficulty}</span>
                  </div>

                  <h3 style={{ fontSize: "1.3rem", fontFamily: "var(--font-display)", marginBottom: "8px" }}>
                    {plan.name}
                  </h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.5, marginBottom: "24px" }}>
                    {plan.description}
                  </p>

                  <div style={{ display: "flex", gap: "20px", fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: "30px" }}>
                    <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                      <Clock size={14} />
                      <span>{plan.duration} mins</span>
                    </div>
                    <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                      <Flame size={14} color="#EF4444" />
                      <span>{plan.calories} kcal</span>
                    </div>
                  </div>
                </div>

                <Link href={`/workouts/${plan.id}`} className="btn btn-primary" style={{ width: "100%", gap: "8px" }}>
                  <Play size={16} fill="#fff" /> View Mapped Exercises
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
