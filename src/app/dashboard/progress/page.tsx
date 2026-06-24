"use client";

import { useEffect, useState } from "react";
import { PlusCircle, LineChart as ChartIcon, Calendar, Info, Scale, Percent } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

interface ProgressLog {
  id: string;
  weight: number | null;
  bodyFat: number | null;
  chest: number | null;
  waist: number | null;
  hips: number | null;
  biceps: number | null;
  thighs: number | null;
  notes: string | null;
  date: string;
}

export default function ProgressTrackerPage() {
  const [logs, setLogs] = useState<ProgressLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Form states
  const [weight, setWeight] = useState("");
  const [bodyFat, setBodyFat] = useState("");
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [hips, setHips] = useState("");
  const [biceps, setBiceps] = useState("");
  const [thighs, setThighs] = useState("");
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [formLoading, setFormLoading] = useState(false);

  const fetchProgress = async () => {
    try {
      const res = await fetch("/api/progress");
      const data = await res.json();
      if (res.ok) setLogs(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setMounted(true);
    fetchProgress();
  }, []);

  const handleLogProgress = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);

    try {
      const res = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weight: weight || undefined,
          bodyFat: bodyFat || undefined,
          chest: chest || undefined,
          waist: waist || undefined,
          hips: hips || undefined,
          biceps: biceps || undefined,
          thighs: thighs || undefined,
          notes: notes || undefined,
          date: date || undefined
        })
      });

      if (res.ok) {
        setWeight("");
        setBodyFat("");
        setChest("");
        setWaist("");
        setHips("");
        setBiceps("");
        setThighs("");
        setNotes("");
        fetchProgress();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  // Format data for chart
  const chartData = logs.map((log) => ({
    date: new Date(log.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
    Weight: log.weight || undefined,
    "Body Fat %": log.bodyFat || undefined,
  }));

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Title */}
      <div>
        <h1 style={{ fontSize: "1.75rem", marginBottom: "8px", fontFamily: "var(--font-display)" }}>
          Progress & Biometrics Tracking
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          Log body metrics and visualize weight and body fat trends over time.
        </p>
      </div>

      {/* Chart Section */}
      {mounted && logs.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px" }} className="grid-cols-2">
          {/* Weight Chart */}
          <div className="glass-card" style={{ padding: "30px" }}>
            <h3 style={{ fontSize: "1.1rem", fontFamily: "var(--font-display)", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Scale size={18} color="var(--primary)" /> Weight Trend (kg)
            </h3>
            <div style={{ width: "100%", height: "260px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="var(--text-muted)" style={{ fontSize: "0.75rem" }} />
                  <YAxis stroke="var(--text-muted)" style={{ fontSize: "0.75rem" }} domain={["dataMin - 2", "dataMax + 2"]} />
                  <Tooltip contentStyle={{ background: "#120E22", border: "1px solid var(--surface-border)", borderRadius: "8px" }} />
                  <Line type="monotone" dataKey="Weight" stroke="var(--primary)" strokeWidth={2} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Body Fat Chart */}
          <div className="glass-card" style={{ padding: "30px" }}>
            <h3 style={{ fontSize: "1.1rem", fontFamily: "var(--font-display)", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Percent size={18} color="var(--accent)" /> Body Fat Trend (%)
            </h3>
            <div style={{ width: "100%", height: "260px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="date" stroke="var(--text-muted)" style={{ fontSize: "0.75rem" }} />
                  <YAxis stroke="var(--text-muted)" style={{ fontSize: "0.75rem" }} domain={["dataMin - 1", "dataMax + 1"]} />
                  <Tooltip contentStyle={{ background: "#120E22", border: "1px solid var(--surface-border)", borderRadius: "8px" }} />
                  <Line type="monotone" dataKey="Body Fat %" stroke="var(--accent)" strokeWidth={2} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "32px" }} className="grid-cols-2">
        {/* Form */}
        <div className="glass-card" style={{ padding: "30px", height: "fit-content" }}>
          <h2 style={{ fontSize: "1.2rem", fontFamily: "var(--font-display)", marginBottom: "20px", display: "flex", alignItems: "center", gap: "8px" }}>
            <PlusCircle size={18} color="var(--primary)" /> Log Daily Biometrics
          </h2>

          <form onSubmit={handleLogProgress} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="grid-cols-2">
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Weight (kg)</label>
                <input
                  type="number"
                  step="any"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="auth-input"
                  placeholder="e.g. 74.5"
                />
              </div>

              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Body Fat %</label>
                <input
                  type="number"
                  step="any"
                  value={bodyFat}
                  onChange={(e) => setBodyFat(e.target.value)}
                  className="auth-input"
                  placeholder="e.g. 15.2"
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label" style={{ fontSize: "0.68rem" }}>Chest (in)</label>
                <input type="number" step="any" value={chest} onChange={(e) => setChest(e.target.value)} className="auth-input" placeholder="e.g. 38" />
              </div>
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label" style={{ fontSize: "0.68rem" }}>Waist (in)</label>
                <input type="number" step="any" value={waist} onChange={(e) => setWaist(e.target.value)} className="auth-input" placeholder="e.g. 32" />
              </div>
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label" style={{ fontSize: "0.68rem" }}>Hips (in)</label>
                <input type="number" step="any" value={hips} onChange={(e) => setHips(e.target.value)} className="auth-input" placeholder="e.g. 36" />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="grid-cols-2">
              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Biceps (in)</label>
                <input
                  type="number"
                  step="any"
                  value={biceps}
                  onChange={(e) => setBiceps(e.target.value)}
                  className="auth-input"
                  placeholder="e.g. 14.5"
                />
              </div>

              <div className="auth-input-group" style={{ marginBottom: 0 }}>
                <label className="auth-label">Thighs (in)</label>
                <input
                  type="number"
                  step="any"
                  value={thighs}
                  onChange={(e) => setThighs(e.target.value)}
                  className="auth-input"
                  placeholder="e.g. 21.5"
                />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "16px" }}>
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
            </div>

            <div className="auth-input-group" style={{ marginBottom: 0 }}>
              <label className="auth-label">Notes</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="auth-input"
                placeholder="e.g. Post-fasting morning check..."
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: "100%", padding: "12px", marginTop: "10px" }} disabled={formLoading}>
              {formLoading ? "Saving..." : "Save Daily Log"}
            </button>
          </form>
        </div>

        {/* History List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <h2 style={{ fontSize: "1.2rem", fontFamily: "var(--font-display)" }}>Recorded Progress Logs</h2>

          {loading ? (
            <div className="glass-card" style={{ padding: "40px", textAlign: "center" }}>
              <p style={{ color: "var(--text-secondary)" }}>Fetching history logs...</p>
            </div>
          ) : logs.length > 0 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxHeight: "650px", overflowY: "auto", paddingRight: "4px" }}>
              {[...logs].reverse().map((log) => (
                <div key={log.id} className="glass-card" style={{ padding: "20px" }}>
                  <div className="flex-between" style={{ borderBottom: "1px solid var(--surface-border)", paddingBottom: "10px", marginBottom: "10px" }}>
                    <div style={{ display: "flex", gap: "6px", alignItems: "center", fontSize: "0.85rem", color: "var(--text-primary)" }}>
                      <Calendar size={14} color="var(--primary)" />
                      <strong>{new Date(log.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</strong>
                    </div>
                  </div>

                  <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "10px",
                    fontSize: "0.82rem",
                    color: "var(--text-secondary)"
                  }}>
                    {log.weight && <div>Weight: <strong>{log.weight} kg</strong></div>}
                    {log.bodyFat && <div>Body Fat: <strong>{log.bodyFat}%</strong></div>}
                    {log.chest && <div>Chest: <strong>{log.chest} in</strong></div>}
                    {log.waist && <div>Waist: <strong>{log.waist} in</strong></div>}
                    {log.hips && <div>Hips: <strong>{log.hips} in</strong></div>}
                    {log.biceps && <div>Biceps: <strong>{log.biceps} in</strong></div>}
                    {log.thighs && <div>Thighs: <strong>{log.thighs} in</strong></div>}
                  </div>

                  {log.notes && (
                    <div style={{
                      marginTop: "12px",
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid var(--surface-border)",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      display: "flex",
                      gap: "6px"
                    }}>
                      <Info size={12} style={{ marginTop: "2px", flexShrink: 0 }} />
                      <span>{log.notes}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card" style={{ padding: "40px", textAlign: "center", color: "var(--text-secondary)" }}>
              <p>No biometrics logged yet. Log your stats on the left.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
