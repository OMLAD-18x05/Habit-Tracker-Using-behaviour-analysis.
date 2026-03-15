import { useState, useEffect } from "react";
import * as api from "../api/client.js";

export function useML(habitId, habits) {
  const [ml, setMl]               = useState(null);
  const [synergy, setSynergy]     = useState(null);
  const [mlLoading, setMlLoading] = useState(false);
  const [mlError, setMlError]     = useState(null);

  // Re-run when active habit or its logs change
  useEffect(() => {
    if (!habitId) return;
    let cancelled = false;

    async function fetchML() {
      setMlLoading(true);
      setMlError(null);
      try {
        const { data } = await api.getAnalysis(habitId);
        if (!cancelled) setMl(data);
      } catch (e) {
        if (!cancelled) {
          const detail = e.response?.data?.detail;
          setMlError(detail || "ML pipeline error");
          setMl(null);
        }
      } finally {
        if (!cancelled) setMlLoading(false);
      }
    }

    fetchML();
    return () => { cancelled = true; };
  }, [habitId, habits]);   // habits in dep array so ML re-runs after toggling a log

  // Synergy matrix — re-fetches when habits list changes
  useEffect(() => {
    if (!habits || habits.length < 2) { setSynergy(null); return; }
    let cancelled = false;
    api.getSynergyMatrix()
      .then(({ data }) => { if (!cancelled) setSynergy(data.pairs); })
      .catch(() => { if (!cancelled) setSynergy(null); });
    return () => { cancelled = true; };
  }, [habits]);

  return { ml, synergy, mlLoading, mlError };
}
