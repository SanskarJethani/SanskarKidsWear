import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import { 
  Sparkles, 
  CreditCard, 
  Target, 
  Dumbbell, 
  Calendar, 
  ArrowRight, 
  PlusCircle, 
  LineChart, 
  ChevronRight 
} from "lucide-react";

export const revalidate = 0;

export default async function DashboardOverview() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    redirect("/login");
  }

  const userId = (session.user as any).id;

  // Fetch metrics and recent logs from database
  const activeMembership = await db.membership.findFirst({
    where: { userId, status: "ACTIVE" },
    include: { plan: true }
  });

  const goalsCount = await db.fitnessGoal.count({
    where: { userId }
  });

  const logsCount = await db.workoutLog.count({
    where: { userId }
  });

  const recentLogs = await db.workoutLog.findMany({
    where: { userId },
    take: 5,
    include: { exercise: true },
    orderBy: { date: "desc" }
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Welcome Banner */}
      <div className="glass-card card-gradient-primary" style={{ padding: "40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "relative", zIndex: 2 }}>
          <span className="badge badge-primary" style={{ gap: "4px", marginBottom: "16px" }}>
            <Sparkles size={10} /> Member Dashboard
          </span>
          <h1 style={{ fontSize: "2rem", marginBottom: "8px", fontFamily: "var(--font-display)" }}>
            Welcome Back, {session.user?.name || "Athlete"}!
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", maxWidth: "600px" }}>
            Your fitness targets are within reach. Track your goals, review your active plans, and log your training sessions today.
          </p>
        </div>
      </div>

      {/* Summary Grid */}
      <div className="grid-cols-3">
        {/* Membership Status Card */}
        <div className="glass-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="flex-between">
            <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Active Membership
            </span>
            <CreditCard size={18} color="var(--primary)" />
          </div>
          {activeMembership ? (
            <div>
              <p style={{ fontSize: "1.5rem", fontWeight: 700, fontFamily: "var(--font-display)" }}>
                {activeMembership.plan.name}
              </p>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "4px" }}>
                Valid till {new Date(activeMembership.endDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </p>
            </div>
          ) : (
            <div>
              <p style={{ fontSize: "1.25rem", fontWeight: 600, color: "#EF4444" }}>No Active Plan</p>
              <Link href="/#pricing" style={{ fontSize: "0.85rem", color: "var(--primary)", marginTop: "4px", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                Subscribe Now <ChevronRight size={14} />
              </Link>
            </div>
          )}
        </div>

        {/* Goals Count Card */}
        <div className="glass-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="flex-between">
            <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Fitness Goals
            </span>
            <Target size={18} color="var(--accent)" />
          </div>
          <div>
            <p style={{ fontSize: "1.75rem", fontWeight: 700, fontFamily: "var(--font-display)" }}>
              {goalsCount}
            </p>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "4px" }}>
              Active goal trackers configured
            </p>
          </div>
        </div>

        {/* Workout Count Card */}
        <div className="glass-card" style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div className="flex-between">
            <span style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Workouts Logged
            </span>
            <Dumbbell size={18} color="var(--primary)" />
          </div>
          <div>
            <p style={{ fontSize: "1.75rem", fontWeight: 700, fontFamily: "var(--font-display)" }}>
              {logsCount}
            </p>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginTop: "4px" }}>
              Total completed sets recorded
            </p>
          </div>
        </div>
      </div>

      {/* Quick Actions & Recent Logs */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px" }} className="grid-cols-2">
        {/* Quick Actions */}
        <div className="glass-card" style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <h2 style={{ fontSize: "1.25rem", fontFamily: "var(--font-display)", borderBottom: "1px solid var(--surface-border)", paddingBottom: "12px" }}>
            Quick Actions
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <Link href="/dashboard/logger" className="btn btn-secondary" style={{ width: "100%", justifyContent: "flex-start", gap: "12px", padding: "14px 20px" }}>
              <PlusCircle size={18} color="var(--primary)" />
              <div style={{ textAlign: "left" }}>
                <p style={{ fontWeight: 600, fontSize: "0.95rem" }}>Log Training Session</p>
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Record sets, weight, and reps</span>
              </div>
            </Link>

            <Link href="/dashboard/progress" className="btn btn-secondary" style={{ width: "100%", justifyContent: "flex-start", gap: "12px", padding: "14px 20px" }}>
              <LineChart size={18} color="var(--accent)" />
              <div style={{ textAlign: "left" }}>
                <p style={{ fontWeight: 600, fontSize: "0.95rem" }}>Update Biometrics</p>
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Track weight and tape measurements</span>
              </div>
            </Link>

            <Link href="/dashboard/goals" className="btn btn-secondary" style={{ width: "100%", justifyContent: "flex-start", gap: "12px", padding: "14px 20px" }}>
              <Target size={18} color="var(--primary)" />
              <div style={{ textAlign: "left" }}>
                <p style={{ fontWeight: 600, fontSize: "0.95rem" }}>Create Fitness Goal</p>
                <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Establish targets and deadlines</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Workouts Timeline */}
        <div className="glass-card" style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <h2 style={{ fontSize: "1.25rem", fontFamily: "var(--font-display)", borderBottom: "1px solid var(--surface-border)", paddingBottom: "12px" }}>
            Recent Activity Logs
          </h2>
          {recentLogs.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {recentLogs.map((log) => (
                <div key={log.id} style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                  <div style={{
                    background: "rgba(139, 92, 246, 0.1)",
                    border: "1px solid rgba(139, 92, 246, 0.2)",
                    padding: "10px",
                    borderRadius: "8px",
                    color: "var(--primary)"
                  }}>
                    <Dumbbell size={16} />
                  </div>
                  <div style={{ flexGrow: 1 }}>
                    <p style={{ fontSize: "0.95rem", fontWeight: 600 }}>{log.exercise.name}</p>
                    <span style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                      {log.sets} sets × {log.reps} reps {log.weight ? `at ${log.weight} kg` : ""}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    <Calendar size={12} />
                    <span>{new Date(log.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "40px 0", color: "var(--text-secondary)" }}>
              <p style={{ fontSize: "0.95rem", marginBottom: "12px" }}>No workouts logged yet.</p>
              <Link href="/dashboard/logger" className="btn btn-primary" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
                Log First Session
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
