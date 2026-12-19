import { useState } from "react";

export function useGemini() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async (prompt: string): Promise<string | null> => {
    setLoading(true); setError(null);
    try {
      const res = await fetch("/api/gemini", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      return data.response;
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "AI unavailable";
      setError(msg); return null;
    } finally { setLoading(false); }
  };

  const getSubstitutions = async (ingredient: string, location?: string) => {
    setLoading(true); setError(null);
    try {
      const res = await fetch("/api/substitutions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ingredient, location }) });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      return data.substitutions;
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Failed to get substitutions";
      setError(msg); return null;
    } finally { setLoading(false); }
  };

  return { loading, error, generate, getSubstitutions };
}
