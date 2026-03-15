import { useState } from "react";
import { useHabits }     from "./hooks/useHabits.js";
import { useML }         from "./hooks/useML.js";
import Sidebar           from "./components/Sidebar.jsx";
import MLDashboard       from "./components/MLDashboard.jsx";

const Tag = ({ label, color, bg }) => (
  <span style={{
    fontSize: 10, fontFamily: "monospace", padding: "2px 9px",
    borderRadius: 20, background: bg || "#1e293b",
    color: color || "#94a3b8", letterSpacing: 1,
  }}>
    {label}
  </span>
);

export default function App() {
  const { habits, loading, error, addHabit, removeHabit, toggleDate, reset } = useHabits();
  const [activeId, setActiveId] = useState(null);

  // Set first habit as default once loaded
  const resolvedId = activeId ?? habits[0]?.id ?? null;
  const activeHabit = habits.find((h) => h.id === resolvedId);

  const { ml, synergy, mlLoading, mlError } = useML(resolvedId, habits);

  const handleToggleDate = (date, currentDone) => {
    if (!activeHabit) return;
    toggleDate(activeHabit.id, date, currentDone);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #060b12; font-family: 'Outfit', sans-serif; color: #e2e8f0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 4px; }
      `}</style>

      <div style={{ minHeight: "100vh", background: "#060b12", paddingBottom: 60 }}>

        {/* ── Topbar ── */}
        <div style={{
          borderBottom: "1px solid #1e293b", padding: "18px 28px",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          background: "#070c14",
        }}>
          <div>
            <div style={{ fontSize: 10, fontFamily: "monospace", color: "#475569", letterSpacing: 3 }}>
              ML HABIT INTELLIGENCE
            </div>
            <div style={{ fontSize: 22, fontWeight: 800, color: "#f1f5f9" }}>
              Pattern Dashboard
            </div>
          </div>
          <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
            <Tag label="K-MEANS++" color="#a78bfa" bg="#1e1040" />
            <Tag label="LOGISTIC REG" color="#38bdf8" bg="#0c1e2e" />
            <Tag label="NAIVE BAYES" color="#34d399" bg="#052010" />
            <Tag label="CUSUM" color="#fbbf24" bg="#1c1200" />
            <Tag label="HOLT'S EXP." color="#f97316" bg="#1c0900" />
            <Tag label="PEARSON r" color="#f472b6" bg="#1c0514" />
          </div>
        </div>

        {/* ── Error banner ── */}
        {error && (
          <div style={{
            margin: "16px 28px 0", padding: "12px 18px",
            background: "#2d0707", border: "1px solid #7f1d1d",
            borderRadius: 10, fontSize: 12, color: "#fca5a5", fontFamily: "monospace",
          }}>
            ⚠️ {error}
          </div>
        )}

        {/* ── Main layout ── */}
        {loading ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
            height: "60vh", color: "#475569", fontFamily: "monospace", fontSize: 12 }}>
            Loading habits…
          </div>
        ) : (
          <div style={{ maxWidth: 1140, margin: "0 auto", padding: "24px 28px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: 20 }}>

              <Sidebar
                habits={habits}
                activeId={resolvedId}
                onSelect={setActiveId}
                onToggleToday={(id, date, done) => toggleDate(id, date, done)}
                onAdd={addHabit}
                onDelete={removeHabit}
                onReset={reset}
                synergy={synergy}
              />

              {activeHabit ? (
                <MLDashboard
                  habit={activeHabit}
                  ml={ml}
                  mlLoading={mlLoading}
                  mlError={mlError}
                  onToggleDate={handleToggleDate}
                />
              ) : (
                <div style={{
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: "#0d1117", border: "1px solid #1e293b",
                  borderRadius: 14, minHeight: 300,
                  color: "#334155", fontFamily: "monospace", fontSize: 12,
                }}>
                  Add a habit to get started.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
