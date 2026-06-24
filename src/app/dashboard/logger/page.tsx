"use client";

import { useEffect, useState } from "react";
import { PlusCircle, Dumbbell, Calendar, Info, Clock, Weight } from "lucide-react";

interface ExerciseOption {
  id: string;
  name: string;
  muscleGroup: string;
}

interface LogEntry {
  id: string;
  exercise: {
    name: string;
    muscleGroup: string;
  };
  sets: number;
  reps: number;
  weight: number | null;
  duration: number | null;
  notes: string | null;
  date: string;
}

export default function WorkoutLoggerPage() {
  const [exercises, setExercises] = useState<ExerciseOption[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [selectedExerciseId, setSelectedExerciseId] = useState("");
  const [sets, setSets] = useState("3");
  const [reps, setReps] = useState("10");
  const [weight, setWeight] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [formLoading, setFormLoading] = useState(false);

  const fetchData = async () => {
    try {
      const [exRes, logRes] = await Promise.all([
        fetch("/api/exercises"),
        fetch("/api/workout-log")
      ]);

      const exData = await exRes.json();
      const logData = await logRes.json();

      if (exRes.ok) {
        setExercises(exData);
        if (exData.length > 0) setSelectedExerciseId(exData[0].id);
      }
      if (logRes.ok) setLogs(logData);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleLogWorkout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedExerciseId || !sets || !reps) return;

    setFormLoading(true);
    try {
      const res = await fetch("/api/workout-log", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseId: selectedExerciseId,
          sets,
          reps,
          weight: weight || undefined,
          duration: duration || undefined,
          notes: notes || undefined,
          date: date || undefined
        })
      });

      if (res.ok) {
        setWeight("");
        setDuration("");
        setNotes("");
        // Reload logs
        const logRes = await fetch("/api/workout-log");
        const logData = await logRes.json();
        if (logRes.ok) setLogs(logData);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: "1.75rem", marginBottom: "8px", fontFamily: "var(--font-display)" }}>
          Workout Logger
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          Log training sets, reps, weights, and durations to review your progress timeline.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px" }} className="grid-cols-2">
        {/* Log Form */}
        <div className="glass-card" style={{ padding: "30px", height: "fit-content" }}>
          <h2 style={{ fontSize: "1.2rem", fontFamily: "var(--font-display)", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
            <PlusCircle size={18} color="var(--primary)" /> Record Training Session
          </h2>

          <form onSubmit={handleLogWorkout} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="auth-input-group" style={{ marginBottom: 0 }}>
              <label className="auth-label">Select Exercise</label>
              <select
                value={selectedExerciseId}
                onChange={(e) => setSelectedExerciseId(e.target.value)}
                className="auth-input"
              >
                {exercises.map((ex) => (
                  <option key={ex.id} value={ex.id} style={{ background: "#120E22" }}>
                    {ex.name} ({ex.muscleGroup})
                  </option>
                ))}
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="grid-cols-2">
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Sets Completed</label>
                <input
                  type="number"
                  value={sets}
                  onChange={(e) => setSets(e.target.value)}
                  className="auth-input"
                  min="1"
                  required
                />
              </div>

              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Reps Completed</label>
                <input
                  type="number"
                  value={reps}
                  onChange={(e) => setReps(e.target.value)}
                  className="auth-input"
                  min="1"
                  required
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="grid-cols-2">
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Weight (kg, optional)</label>
                <input
                  type="number"
                  step="any"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="auth-input"
                  placeholder="e.g. 60"
                />
              </div>

              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Duration (mins, optional)</label>
                <input
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="auth-input"
                  placeholder="e.g. 5"
                />
              </div>
            </div>

            <div className="auth-input-group" style={{ marginBottom: 0 }}>
              <label className="auth-label">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="auth-input"
                required
              />
            </div>

            <div className="auth-input-group" style={{ marginBottom: 0 }}>
              <label className="auth-label">Workout Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="auth-input"
                placeholder="e.g. Felt strong, focus on negative phase..."
                rows={3}
                style={{ resize: "none" }}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "12px", marginTop: "10px" }} disabled={formLoading}>
              {formLoading ? "Recording..." : "Log Workout Set"}
            </button>
          </form>
        </div>

        {/* History Timeline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h2 style={{ fontSize: "1.2rem", fontFamily: "var(--font-display)" }}>Training History Logs</h2>

          {loading ? (
            <div className="glass-card" style={{ padding: "40px", textAlign: "center" }}>
              <p style={{ color: "var(--text-secondary)" }}>Fetching workout logs...</p>
            </div>
          ) : logs.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxHeight: "620px", overflowY: "auto", paddingRight: "4px" }}>
              {logs.map((log) => (
                <div key={log.id} className="glass-card" style={{ padding: "20px" }}>
                  <div className="flex-between" style={{ marginBottom: "12px" }}>
                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                      <Dumbbell size={16} color="var(--primary)" />
                      <h3 style={{ fontSize: "1.05rem", fontFamily: "var(--font-display)" }}>{log.exercise.name}</h3>
                    </div>
                    <span className="badge badge-accent" style={{ fontSize: "0.6rem", padding: "1px 6px" }}>
                      {log.exercise.muscleGroup}
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: "20px", fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "12px" }}>
                    <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                      <strong>{log.sets}</strong> sets × <strong>{log.reps}</strong> reps
                    </div>
                    {log.weight && (
                      <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                        <Weight size={12} />
                        <span>{log.weight} kg</span>
                      </div>
                    )}
                    {log.duration && (
                      <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                        <Clock size={12} />
                        <span>{log.duration} mins</span>
                      </div>
                    )}
                  </div>

                  {log.notes && (
                    <div style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid var(--surface-border)",
                      borderRadius: "6px",
                      padding: "8px 12px",
                      fontSize: "0.8rem",
                      color: "var(--text-muted)",
                      display: "flex",
                      gap: "6px",
                      alignItems: "flex-start"
                    }}>
                      <Info size={12} style={{ marginTop: "3px", flexShrink: 0 }} />
                      <span>{log.notes}</span>
                    </div>
                  )}

                  <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "10px", fontSize: "0.75rem", color: "var(--text-muted)" }}>
                    <Calendar size={12} style={{ marginRight: "4px", marginTop: "1px" }} />
                    <span>{new Date(log.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card" style={{ padding: "40px", textAlign: "center", color: "var(--text-secondary)" }}>
              <p>No logged sets yet. Enter your workout metrics on the left.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
