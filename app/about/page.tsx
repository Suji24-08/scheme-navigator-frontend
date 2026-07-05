import Nav from "../components/Nav";

export default function About() {
  return (
    <div className="min-h-screen bg-[#0a0d14] text-gray-300">
      <Nav />
      <div className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="text-2xl font-bold text-white">About this project</h1>
        <p className="mt-4 text-sm leading-relaxed">
          Millions of people are eligible for government welfare schemes —
          scholarships, pensions, subsidies, health insurance — but never
          find out, because eligibility rules are scattered across dense
          official documents.
        </p>
        <p className="mt-4 text-sm leading-relaxed">
          Scheme Navigator lets someone describe their situation in plain
          language and get back a citation-backed answer: which schemes they
          likely qualify for, and which ones need manual verification with a
          local office — never a confident guess without evidence.
        </p>
      </div>
    </div>
  );
}