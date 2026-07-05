import Nav from "../components/Nav";

const AGENTS = [
  ["1. Profile Extraction", "Parses free-text input into structured facts (income, state, occupation, age, family). Flags ambiguous fields instead of guessing."],
  ["2. Scheme Retrieval (RAG)", "Embeds the query and searches a Chroma vector store of real scheme documents. Retries with a refined query (max 2 attempts) if results look weak."],
  ["3. Eligibility Reasoning", "Checks the person's facts against each candidate scheme's actual stated criteria. Returns eligible, not_eligible, or insufficient_evidence — never defaults to yes."],
  ["4. Explainer / Confidence Router", "Writes the plain-language result with citation, and autonomously decides whether to show it as a confirmed match or flag it for local-office verification, based on its own confidence score."],
];

export default function Technology() {
  return (
    <div className="min-h-screen bg-[#0a0d14] text-gray-300">
      <Nav />
      <div className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="text-2xl font-bold text-white">How it works</h1>
        <p className="mt-3 text-sm text-gray-400">
          Built with LangGraph orchestration, Chroma for retrieval, FastAPI
          backend, and LangSmith tracing. A 4-agent pipeline processes every
          query.
        </p>

        <div className="mt-8 space-y-4">
          {AGENTS.map(([title, desc]) => (
            <div key={title} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
              <h3 className="text-sm font-semibold text-white">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-400">{desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs text-gray-500">
          Every agent decision is logged to a persistent, timestamped audit
          trail for transparency and review.
        </p>
      </div>
    </div>
  );
}