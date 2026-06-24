"use client";

import { useEffect, useState } from "react";
import { PlusCircle, Target, Trophy, Trash2, Edit2, CheckCircle, RefreshCw } from "lucide-react";

interface Goal {
  id: string;
  type: string;
  title: string;
  target: number;
  current: number;
  unit: string;
  deadline: string | null;
  status: string;
}

export default function GoalsTrackerPage() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [title, setTitle] = useState("");
  const [type, setType] = useState("Strength");
  const [target, setTarget] = useState("");
  const [current, setCurrent] = useState("");
  const [unit, setUnit] = useState("kg");
  const [deadline, setDeadline] = useState("");
  const [formLoading, setFormLoading] = useState(false);

  // Edit states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCurrent, setEditCurrent] = useState("");

  const fetchGoals = async () => {
    try {
      const res = await fetch("/api/goals");
      const data = await res.json();
      if (res.ok) setGoals(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleCreateGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !target || !current || !unit) return;

    setFormLoading(true);
    try {
      const res = await fetch("/api/goals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          type,
          target,
          current,
          unit,
          deadline: deadline || undefined,
        })
      });

      if (res.ok) {
        setTitle("");
        setTarget("");
        setCurrent("");
        setDeadline("");
        fetchGoals();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateProgress = async (id: string, newCurrent: number) => {
    try {
      const res = await fetch("/api/goals", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          current: newCurrent,
        })
      });

      if (res.ok) {
        setEditingId(null);
        fetchGoals();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleComplete = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "COMPLETED" ? "IN_PROGRESS" : "COMPLETED";
    try {
      await fetch("/api/goals", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          status: newStatus
        })
      });
      fetchGoals();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteGoal = async (id: string) => {
    if (!confirm("Are you sure you want to delete this goal?")) return;
    try {
      const res = await fetch(`/api/goals?id=${id}`, {
        method: "DELETE"
      });
      if (res.ok) fetchGoals();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: "1.75rem", marginBottom: "8px", fontFamily: "var(--font-display)" }}>
          Fitness Goals Tracker
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          Establish, monitor, and complete metrics and targets over time.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px" }} className="grid-cols-2">
        {/* Create Goal Form */}
        <div className="glass-card" style={{ padding: "30px", height: "fit-content" }}>
          <h2 style={{ fontSize: "1.2rem", fontFamily: "var(--font-display)", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
            <PlusCircle size={18} color="var(--primary)" /> Set New Fitness Goal
          </h2>

          <form onSubmit={handleCreateGoal} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div className="auth-input-group" style={{ marginBottom: 0 }}>
              <label className="auth-label">Goal Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="auth-input"
                placeholder="e.g. Bench Press PR, Target Weight"
                required
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="grid-cols-2">
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Category</label>
                <select value={type} onChange={(e) => setType(e.target.value)} className="auth-input">
                  <option value="Strength" style={{ background: "#120E22" }}>Strength</option>
                  <option value="Weight" style={{ background: "#120E22" }}>Weight / Body fat</option>
                  <option value="Endurance" style={{ background: "#120E22" }}>Endurance / Cardio</option>
                  <option value="Habit" style={{ background: "#120E22" }}>Habit / Consistency</option>
                </select>
              </div>

              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Unit</label>
                <input
                  type="text"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  className="auth-input"
                  placeholder="e.g. kg, reps, mins"
                  required
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="grid-cols-2">
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Current Value</label>
                <input
                  type="number"
                  step="any"
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                  className="auth-input"
                  placeholder="e.g. 70"
                  required
                />
              </div>

              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Target Value</label>
                <input
                  type="number"
                  step="any"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  className="auth-input"
                  placeholder="e.g. 90"
                  required
                />
              </div>
            </div>

            <div className="auth-input-group" style={{ marginBottom: 0 }}>
              <label className="auth-label">Target Deadline</label>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="auth-input"
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "12px", marginTop: "10px" }} disabled={formLoading}>
              {formLoading ? "Creating..." : "Establish Goal"}
            </button>
          </form>
        </div>

        {/* Goals List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h2 style={{ fontSize: "1.2rem", fontFamily: "var(--font-display)" }}>Active Tracker Logs</h2>

          {loading ? (
            <div className="glass-card" style={{ padding: "40px", textAlign: "center" }}>
              <p style={{ color: "var(--text-secondary)" }}>Fetching target goals...</p>
            </div>
          ) : goals.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {goals.map((goal) => {
                const percent = Math.min(Math.round((goal.current / goal.target) * 100), 100);
                const isCompleted = goal.status === "COMPLETED";

                return (
                  <div key={goal.id} className="glass-card" style={{
                    padding: "24px",
                    border: isCompleted ? "1px solid rgba(34, 197, 94, 0.3)" : "1px solid var(--surface-border)",
                    position: "relative"
                  }}>
                    <div className="flex-between" style={{ marginBottom: "16px", alignItems: "flex-start" }}>
                      <div>
                        <span className="badge badge-accent" style={{ fontSize: "0.6rem", padding: "1px 6px", marginBottom: "6px" }}>
                          {goal.type}
                        </span>
                        <h3 style={{ fontSize: "1.1rem", fontFamily: "var(--font-display)", textDecoration: isCompleted ? "line-through" : "none", color: isCompleted ? "var(--text-secondary)" : "var(--text-primary)" }}>
                          {goal.title}
                        </h3>
                        {goal.deadline && (
                          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                            By {new Date(goal.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                          </span>
                        )}
                      </div>

                      {/* Controls */}
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          onClick={() => handleToggleComplete(goal.id, goal.status)}
                          style={{ background: "none", border: "none", cursor: "pointer", color: isCompleted ? "#4ADE80" : "var(--text-muted)" }}
                          title="Toggle Complete"
                        >
                          <CheckCircle size={18} />
                        </button>
                        <button
                          onClick={() => {
                            setEditingId(editingId === goal.id ? null : goal.id);
                            setEditCurrent(goal.current.toString());
                          }}
                          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-secondary)" }}
                          title="Edit Progress"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteGoal(goal.id)}
                          style={{ background: "none", border: "none", cursor: "pointer", color: "#EF4444" }}
                          title="Delete Goal"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Progress Slider / Editor */}
                    {editingId === goal.id ? (
                      <div style={{
                        display: "flex",
                        gap: "10px",
                        marginBottom: "16px",
                        background: "rgba(255, 255, 255, 0.02)",
                        padding: "10px",
                        borderRadius: "6px",
                        alignItems: "center"
                      }}>
                        <input
                          type="number"
                          step="any"
                          value={editCurrent}
                          onChange={(e) => setEditCurrent(e.target.value)}
                          className="auth-input"
                          style={{ flex: 1, padding: "8px 12px", fontSize: "0.85rem" }}
                        />
                        <button
                          onClick={() => handleUpdateProgress(goal.id, parseFloat(editCurrent))}
                          className="btn btn-primary"
                          style={{ padding: "8px 14px", fontSize: "0.8rem" }}
                        >
                          Save
                        </button>
                      </div>
                    ) : null}

                    {/* Progress Bar & Numeric stats */}
                    <div>
                      <div className="flex-between" style={{ fontSize: "0.85rem", marginBottom: "8px" }}>
                        <span style={{ color: "var(--text-secondary)" }}>
                          {goal.current} / {goal.target} {goal.unit}
                        </span>
                        <strong style={{ color: isCompleted ? "#4ADE80" : "var(--primary)" }}>
                          {percent}%
                        </strong>
                      </div>
                      
                      {/* Bar */}
                      <div style={{
                        height: "8px",
                        width: "100%",
                        background: "rgba(255, 255, 255, 0.05)",
                        borderRadius: "4px",
                        overflow: "hidden"
                      }}>
                        <div style={{
                          height: "100%",
                          width: `${percent}%`,
                          background: isCompleted ? "var(--accent)" : "var(--grad-primary)",
                          borderRadius: "4px",
                          transition: "width 0.4s ease-out"
                        }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="glass-card" style={{ padding: "40px", textAlign: "center", color: "var(--text-secondary)" }}>
              <p>No goals defined yet. Establish one using the form on the left.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
