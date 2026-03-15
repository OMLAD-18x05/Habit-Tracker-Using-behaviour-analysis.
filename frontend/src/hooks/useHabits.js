import { useState, useEffect, useCallback } from "react";
import * as api from "../api/client.js";

export function useHabits() {
  const [habits, setHabits]   = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const fetchHabits = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.getHabits();
      setHabits(data);
      setError(null);
    } catch (e) {
      setError("Cannot reach backend. Is the server running on port 8000?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchHabits(); }, [fetchHabits]);

  const addHabit = useCallback(async ({ name, emoji, color }) => {
    const { data } = await api.createHabit({ name, emoji, color });
    setHabits((prev) => [...prev, data]);
    return data;
  }, []);

  const removeHabit = useCallback(async (id) => {
    await api.deleteHabit(id);
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }, []);

  const toggleDate = useCallback(async (habitId, date, currentDone) => {
    const { data } = await api.toggleLog(habitId, date, !currentDone);
    setHabits((prev) => prev.map((h) => (h.id === habitId ? data : h)));
  }, []);

  const reset = useCallback(async () => {
    const { data } = await api.resetHabits();
    setHabits(data);
  }, []);

  return { habits, loading, error, addHabit, removeHabit, toggleDate, reset, refetch: fetchHabits };
}
