"use client";

import { useState } from "react";
import Nav from "../components/Nav";

type FollowupState = {
  question: string;
  answer: string | null;
  loading: boolean;
  error: string | null;
};

type FinalResult = {
  scheme_name: string;
  show_as: "confirmed_match" | "verify_with_local_office" | "not_shown";
  plain_language_summary: string;
  citation: string;
  confidence: number;
};

type ApiResponse = {
  profile: Record<string, unknown>;
  final_results: FinalResult[];
  audit_log: unknown[];
  refusal_message?: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function CheckPage() {
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [followups, setFollowups] = useState<Record<number, FollowupState>>({});

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!description.trim()) return;

    setLoading(true);
    setError(null);
    setShowResults(false);
    setResult(null);

    try {
      const res = await fetch(`${API_URL}/check-eligibility`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description }),
      });
      if (!res.ok) throw new Error(`Server responded with ${res.status}`);
      const data: ApiResponse = await res.json();
      setResult(data);
      setTimeout(() => setShowResults(true), 50);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleAskFollowup(index: number, schemeName: string) {
  const current = followups[index] || { question: "", answer: null, loading: false, error: null };
  if (!current.question.trim()) return;

  setFollowups((prev) => ({
    ...prev,
    [index]: { ...current, loading: true, error: null },
  }));

  try {
    const res = await fetch(`${API_URL}/ask-followup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scheme_name: schemeName, question: current.question }),
    });
    if (!res.ok) throw new Error(`Server responded with ${res.status}`);
    const data: { answer: string } = await res.json();
    setFollowups((prev) => ({
      ...prev,
      [index]: { ...current, loading: false, answer: data.answer },
    }));
  } catch (err) {
    setFollowups((prev) => ({
      ...prev,
      [index]: {
        ...current,
        loading: false,
        error: err instanceof Error ? err.message : "Something went wrong.",
      },
    }));
  }
}

  return (
    <div className="min-h-screen bg-[#0a0d14]">
      <Nav />

      <div className="mx-auto max-w-2xl px-6 pt-16 text-center">
        <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/5 px-3 py-1 text-[11px] font-medium tracking-wide text-cyan-400">
          Powered by LangGraph · RAG · Multi-Agent Reasoning
        </span>
        <h1 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
          Know your <span className="text-cyan-400">rights</span>. Instantly.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-400">
          Describe your income, state, occupation, age, and family details.
          We&apos;ll check real government scheme rules and tell you exactly
          what you qualify for.
        </p>
      </div>

      <div className="mx-auto max-w-2xl px-6 pt-10">
        <form onSubmit={handleSubmit}>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. I am a 45 year old daily wage worker in Tamil Nadu, earn about 15000 a month, have 4 people in my family"
            rows={3}
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-gray-200 outline-none transition-all placeholder:text-gray-500 focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/30"
          />
          <div className="mt-4 text-center">
            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-cyan-400 px-8 py-2.5 text-sm font-semibold text-[#0a0d14] transition-transform hover:bg-cyan-300 active:scale-95 disabled:opacity-50"
            >
              {loading ? "Checking..." : "Run Eligibility Check"}
            </button>
          </div>
        </form>

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        {result && (
          <div
            className={`mt-10 space-y-3 pb-16 transition-all duration-500 ${
              showResults ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
          >
            {result.final_results.length === 0 && (
                <p className="text-center text-sm text-gray-500">
                    {result.refusal_message
                        ? result.refusal_message
                            : "No matching schemes were found based on what you told us."}
                </p>
            )}

            {result.final_results.map((r, i) => {
              const eligible = r.show_as === "confirmed_match";
              return (
                <div
                  key={i}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:border-cyan-400/30 hover:bg-white/[0.05]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-semibold capitalize text-white">
                      {r.scheme_name.replace(/_/g, " ")}
                    </h3>
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-medium ${
                        eligible
                          ? "bg-emerald-400/10 text-emerald-400"
                          : "bg-amber-400/10 text-amber-400"
                      }`}
                    >
                      {eligible ? "Eligible match" : "Verify locally"}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400">
                    {r.plain_language_summary}
                  </p>
                  <div className="mt-3 flex gap-4 border-t border-white/5 pt-3 font-mono text-[11px] text-gray-500">
                    <span>Confidence {(r.confidence * 100).toFixed(0)}%</span>
                    <span>Source: {r.citation}</span>
                  </div>
                  <div className="mt-4 border-t border-white/5 pt-3">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={followups[i]?.question || ""}
                        onChange={(e) =>
                          setFollowups((prev) => ({
                            ...prev,
                            [i]: {
                              ...(prev[i] || { question: "", answer: null, loading: false, error: null }),
                              question: e.target.value,
                            },
                          }))
                        }
                        placeholder="Ask about this scheme..."
                        className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-gray-200 outline-none placeholder:text-gray-500 focus:border-cyan-400/50"
                      />
                      <button
                        onClick={() => handleAskFollowup(i, r.scheme_name)}
                        disabled={followups[i]?.loading}
                        className="rounded-lg bg-cyan-400/10 px-3 py-2 text-xs font-medium text-cyan-400 transition-colors hover:bg-cyan-400/20 disabled:opacity-50"
                      >
                        {followups[i]?.loading ? "..." : "Ask"}
                      </button>
                    </div>

                    {followups[i]?.error && (
                      <p className="mt-2 text-xs text-red-400">{followups[i].error}</p>
                    )}
                    {followups[i]?.answer && (
                      <p className="mt-2 text-xs leading-relaxed text-gray-300">
                        {followups[i].answer}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}