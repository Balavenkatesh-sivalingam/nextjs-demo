"use client";

import { useState } from "react";

type DebugResponse = {
  ok: boolean;
  message: string;
  timestamp: string;
};

export default function DebugStatusPanel() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DebugResponse | null>(null);
  const [error, setError] = useState("");

  async function runCheck(shouldFail = false) {
    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch(
        `/api/debug-status${shouldFail ? "?fail=true" : ""}`
      );

      const data: DebugResponse = await response.json();

      console.log("Debug route response:", {
        status: response.status,
        data,
      });

      if (!response.ok) {
        throw new Error(`${response.status} ${data.message}`);
      }

      setResult(data);
    } catch (err) {
      console.error("Client-side debug fetch failed:", err);

      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      <h2 className="mb-3 text-2xl font-semibold text-white">
        Debug Status Panel
      </h2>

      <p className="mb-6 text-sm leading-6 text-zinc-300">
        Use these buttons, then inspect the browser console, Network tab, and
        your terminal running Next.js.
      </p>

      <div className="mb-6 flex flex-wrap gap-3">
        <button
          onClick={() => runCheck(false)}
          disabled={loading}
          className="rounded-lg bg-cyan-500 px-4 py-2 font-medium text-black transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Run success check
        </button>

        <button
          onClick={() => runCheck(true)}
          disabled={loading}
          className="rounded-lg bg-red-500 px-4 py-2 font-medium text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Run failure check
        </button>
      </div>

      {loading && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
          <p className="text-zinc-300">Running debug request...</p>
        </div>
      )}

      {result && (
        <div className="rounded-xl border border-emerald-800 bg-emerald-950/30 p-4">
          <p className="font-medium text-emerald-400">Success response</p>
          <p className="mt-2 text-sm text-emerald-200">
            {result.message}
          </p>
          <p className="mt-1 text-xs text-emerald-300/80">
            Timestamp: {result.timestamp}
          </p>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-red-800 bg-red-950/30 p-4">
          <p className="font-medium text-red-400">Handled client error</p>
          <p className="mt-2 text-sm text-red-200">{error}</p>
        </div>
      )}
    </section>
  );
}