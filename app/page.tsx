// // // // // import Image from "next/image";

// // // // // export default function Home() {
// // // // //   return (
// // // // //     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
// // // // //       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
// // // // //         <Image
// // // // //           className="dark:invert"
// // // // //           src="/next.svg"
// // // // //           alt="Next.js logo"
// // // // //           width={100}
// // // // //           height={20}
// // // // //           priority
// // // // //         />
// // // // //         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
// // // // //           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
// // // // //             To get started, edit the page.tsx file.
// // // // //           </h1>
// // // // //           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
// // // // //             Looking for a starting point or more instructions? Head over to{" "}
// // // // //             <a
// // // // //               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // // //               className="font-medium text-zinc-950 dark:text-zinc-50"
// // // // //             >
// // // // //               Templates
// // // // //             </a>{" "}
// // // // //             or the{" "}
// // // // //             <a
// // // // //               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // // //               className="font-medium text-zinc-950 dark:text-zinc-50"
// // // // //             >
// // // // //               Learning
// // // // //             </a>{" "}
// // // // //             center.
// // // // //           </p>
// // // // //         </div>
// // // // //         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
// // // // //           <a
// // // // //             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
// // // // //             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // // //             target="_blank"
// // // // //             rel="noopener noreferrer"
// // // // //           >
// // // // //             <Image
// // // // //               className="dark:invert"
// // // // //               src="/vercel.svg"
// // // // //               alt="Vercel logomark"
// // // // //               width={16}
// // // // //               height={16}
// // // // //             />
// // // // //             Deploy Now
// // // // //           </a>
// // // // //           <a
// // // // //             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
// // // // //             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
// // // // //             target="_blank"
// // // // //             rel="noopener noreferrer"
// // // // //           >
// // // // //             Documentation
// // // // //           </a>
// // // // //         </div>
// // // // //       </main>
// // // // //     </div>
// // // // //   );
// // // // // }


// // // // "use client";

// // // // import { useState } from "react";

// // // // type FinalResult = {
// // // //   scheme_name: string;
// // // //   show_as: "confirmed_match" | "verify_with_local_office" | "not_shown";
// // // //   plain_language_summary: string;
// // // //   citation: string;
// // // //   confidence: number;
// // // // };

// // // // type ApiResponse = {
// // // //   profile: Record<string, unknown>;
// // // //   final_results: FinalResult[];
// // // //   audit_log: unknown[];
// // // // };

// // // // const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

// // // // export default function Home() {
// // // //   const [description, setDescription] = useState("");
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [error, setError] = useState<string | null>(null);
// // // //   const [result, setResult] = useState<ApiResponse | null>(null);

// // // //   async function handleSubmit(e: React.FormEvent) {
// // // //     e.preventDefault();
// // // //     if (!description.trim()) return;

// // // //     setLoading(true);
// // // //     setError(null);
// // // //     setResult(null);

// // // //     try {
// // // //       const res = await fetch(`${API_URL}/check-eligibility`, {
// // // //         method: "POST",
// // // //         headers: { "Content-Type": "application/json" },
// // // //         body: JSON.stringify({ description }),
// // // //       });

// // // //       if (!res.ok) {
// // // //         throw new Error(`Server responded with ${res.status}`);
// // // //       }

// // // //       const data: ApiResponse = await res.json();
// // // //       setResult(data);
// // // //     } catch (err) {
// // // //       setError(
// // // //         err instanceof Error
// // // //           ? err.message
// // // //           : "Something went wrong. Please try again."
// // // //       );
// // // //     } finally {
// // // //       setLoading(false);
// // // //     }
// // // //   }

// // // //   return (
// // // //     <main className="min-h-screen bg-slate-50 px-4 py-10">
// // // //       <div className="mx-auto max-w-2xl">
// // // //         <h1 className="text-2xl font-semibold text-slate-900">
// // // //           Government Scheme Eligibility Navigator
// // // //         </h1>
// // // //         <p className="mt-2 text-sm text-slate-600">
// // // //           Describe yourself in plain language — your income, state, occupation,
// // // //           age, and family details — and we&apos;ll check which government welfare
// // // //           schemes you may be eligible for.
// // // //         </p>

// // // //         <form onSubmit={handleSubmit} className="mt-6">
// // // //           <textarea
// // // //             value={description}
// // // //             onChange={(e) => setDescription(e.target.value)}
// // // //             placeholder="e.g. I am a 45 year old daily wage worker in Tamil Nadu, earn about 15000 a month, have 4 people in my family"
// // // //             rows={4}
// // // //             className="w-full rounded-lg border border-slate-300 p-3 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
// // // //           />
// // // //           <button
// // // //             type="submit"
// // // //             disabled={loading}
// // // //             className="mt-3 rounded-lg bg-slate-900 px-5 py-2 text-sm font-medium text-white disabled:opacity-50"
// // // //           >
// // // //             {loading ? "Checking..." : "Check Eligibility"}
// // // //           </button>
// // // //         </form>

// // // //         {error && (
// // // //           <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
// // // //             {error}
// // // //           </div>
// // // //         )}

// // // //         {result && (
// // // //           <div className="mt-8 space-y-4">
// // // //             <h2 className="text-lg font-medium text-slate-900">Results</h2>

// // // //             {result.final_results.length === 0 && (
// // // //               <p className="text-sm text-slate-600">
// // // //                 No matching schemes were found based on the information provided.
// // // //               </p>
// // // //             )}

// // // //             {result.final_results.map((r, i) => (
// // // //               <div
// // // //                 key={i}
// // // //                 className={`rounded-lg border p-4 ${
// // // //                   r.show_as === "confirmed_match"
// // // //                     ? "border-green-200 bg-green-50"
// // // //                     : "border-amber-200 bg-amber-50"
// // // //                 }`}
// // // //               >
// // // //                 <div className="flex items-center justify-between">
// // // //                   <h3 className="font-medium text-slate-900">
// // // //                     {r.scheme_name.replace(/_/g, " ")}
// // // //                   </h3>
// // // //                   <span
// // // //                     className={`rounded-full px-2 py-0.5 text-xs font-medium ${
// // // //                       r.show_as === "confirmed_match"
// // // //                         ? "bg-green-200 text-green-800"
// // // //                         : "bg-amber-200 text-amber-800"
// // // //                     }`}
// // // //                   >
// // // //                     {r.show_as === "confirmed_match"
// // // //                       ? "Likely Eligible"
// // // //                       : "Verify With Local Office"}
// // // //                   </span>
// // // //                 </div>
// // // //                 <p className="mt-2 text-sm text-slate-700">
// // // //                   {r.plain_language_summary}
// // // //                 </p>
// // // //                 <p className="mt-2 text-xs text-slate-500">
// // // //                   Confidence: {(r.confidence * 100).toFixed(0)}% · Source:{" "}
// // // //                   {r.citation}
// // // //                 </p>
// // // //               </div>
// // // //             ))}
// // // //           </div>
// // // //         )}
// // // //       </div>
// // // //     </main>
// // // //   );
// // // // }


// // // "use client";

// // // import { useState } from "react";

// // // type FinalResult = {
// // //   scheme_name: string;
// // //   show_as: "confirmed_match" | "verify_with_local_office" | "not_shown";
// // //   plain_language_summary: string;
// // //   citation: string;
// // //   confidence: number;
// // // };

// // // type ApiResponse = {
// // //   profile: Record<string, unknown>;
// // //   final_results: FinalResult[];
// // //   audit_log: unknown[];
// // // };

// // // const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

// // // function Stamp({ eligible }: { eligible: boolean }) {
// // //   const color = eligible ? "var(--eligible)" : "var(--verify)";
// // //   return (
// // //     <div
// // //       className="pointer-events-none absolute -top-3 -right-3 flex h-16 w-16 shrink-0 rotate-[-9deg] items-center justify-center rounded-full border-[3px] text-center font-display text-[10px] font-semibold leading-tight tracking-wide"
// // //       style={{ borderColor: color, color }}
// // //     >
// // //       {eligible ? "ELIGIBLE" : "VERIFY"}
// // //     </div>
// // //   );
// // // }

// // // export default function Home() {
// // //   const [description, setDescription] = useState("");
// // //   const [loading, setLoading] = useState(false);
// // //   const [error, setError] = useState<string | null>(null);
// // //   const [result, setResult] = useState<ApiResponse | null>(null);

// // //   async function handleSubmit(e: React.FormEvent) {
// // //     e.preventDefault();
// // //     if (!description.trim()) return;

// // //     setLoading(true);
// // //     setError(null);
// // //     setResult(null);

// // //     try {
// // //       const res = await fetch(`${API_URL}/check-eligibility`, {
// // //         method: "POST",
// // //         headers: { "Content-Type": "application/json" },
// // //         body: JSON.stringify({ description }),
// // //       });

// // //       if (!res.ok) throw new Error(`Server responded with ${res.status}`);

// // //       const data: ApiResponse = await res.json();
// // //       setResult(data);
// // //     } catch (err) {
// // //       setError(
// // //         err instanceof Error ? err.message : "Something went wrong. Please try again."
// // //       );
// // //     } finally {
// // //       setLoading(false);
// // //     }
// // //   }

// // //   return (
// // //     <main className="min-h-screen px-4 py-14">
// // //       <div className="mx-auto max-w-2xl">
// // //         {/* Header */}
// // //         <div className="mb-10 border-b pb-8" style={{ borderColor: "var(--line)" }}>
// // //           <p
// // //             className="font-mono text-xs uppercase tracking-[0.2em]"
// // //             style={{ color: "var(--marigold)" }}
// // //           >
// // //             Eligibility Register · No. 001
// // //           </p>
// // //           <h1 className="font-display mt-2 text-3xl font-semibold">
// // //             Which schemes can you claim?
// // //           </h1>
// // //           <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
// // //             Describe your income, state, occupation, age, and family details in
// // //             your own words. We&apos;ll check them against real scheme rules and
// // //             tell you exactly what to do next.
// // //           </p>
// // //         </div>

// // //         {/* Form */}
// // //         <form onSubmit={handleSubmit}>
// // //           <label className="font-mono text-xs uppercase tracking-wide" style={{ color: "var(--ink-soft)" }}>
// // //             Your situation
// // //           </label>
// // //           <textarea
// // //             value={description}
// // //             onChange={(e) => setDescription(e.target.value)}
// // //             placeholder="e.g. I am a 45 year old daily wage worker in Tamil Nadu, earn about 15000 a month, have 4 people in my family"
// // //             rows={4}
// // //             className="mt-2 w-full rounded-md border bg-white p-3 text-sm outline-none transition-colors focus:border-[var(--ink)]"
// // //             style={{ borderColor: "var(--line)" }}
// // //           />
// // //           <button
// // //             type="submit"
// // //             disabled={loading}
// // //             className="mt-4 rounded-md px-6 py-2.5 text-sm font-medium text-white transition-opacity disabled:opacity-50"
// // //             style={{ backgroundColor: "var(--ink)" }}
// // //           >
// // //             {loading ? "Checking…" : "Check eligibility →"}
// // //           </button>
// // //         </form>

// // //         {error && (
// // //           <div
// // //             className="mt-6 rounded-md border p-4 text-sm"
// // //             style={{ borderColor: "var(--verify)", backgroundColor: "var(--verify-bg)", color: "var(--verify)" }}
// // //           >
// // //             {error}
// // //           </div>
// // //         )}

// // //         {/* Results */}
// // //         {result && (
// // //           <div className="mt-12">
// // //             <p
// // //               className="font-mono text-xs uppercase tracking-[0.2em]"
// // //               style={{ color: "var(--ink-soft)" }}
// // //             >
// // //               Register entries · {result.final_results.length} found
// // //             </p>

// // //             {result.final_results.length === 0 && (
// // //               <p className="mt-4 text-sm" style={{ color: "var(--ink-soft)" }}>
// // //                 No matching schemes were found based on what you told us. Try
// // //                 adding more detail about your income, state, or occupation.
// // //               </p>
// // //             )}

// // //             <div className="mt-4 space-y-4">
// // //               {result.final_results.map((r, i) => {
// // //                 const eligible = r.show_as === "confirmed_match";
// // //                 return (
// // //                   <div
// // //                     key={i}
// // //                     className="relative rounded-md border bg-white p-5"
// // //                     style={{ borderColor: "var(--line)" }}
// // //                   >
// // //                     <Stamp eligible={eligible} />
// // //                     <h3 className="font-display pr-14 text-lg font-semibold capitalize">
// // //                       {r.scheme_name.replace(/_/g, " ")}
// // //                     </h3>
// // //                     <p className="mt-2 text-sm leading-relaxed" style={{ color: "var(--ink-soft)" }}>
// // //                       {r.plain_language_summary}
// // //                     </p>
// // //                     <div
// // //                       className="font-mono mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t pt-3 text-[11px]"
// // //                       style={{ borderColor: "var(--line)", color: "var(--ink-soft)" }}
// // //                     >
// // //                       <span>CONFIDENCE {(r.confidence * 100).toFixed(0)}%</span>
// // //                       <span>SOURCE: {r.citation}</span>
// // //                     </div>
// // //                   </div>
// // //                 );
// // //               })}
// // //             </div>
// // //           </div>
// // //         )}
// // //       </div>
// // //     </main>
// // //   );
// // // }

// // "use client";

// // import { useState } from "react";

// // type FinalResult = {
// //   scheme_name: string;
// //   show_as: "confirmed_match" | "verify_with_local_office" | "not_shown";
// //   plain_language_summary: string;
// //   citation: string;
// //   confidence: number;
// // };

// // type ApiResponse = {
// //   profile: Record<string, unknown>;
// //   final_results: FinalResult[];
// //   audit_log: unknown[];
// // };

// // const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

// // const ICON_COLORS = [
// //   { bg: "#E1F5EE", fg: "#0F6E56" },
// //   { bg: "#FAECE7", fg: "#993C1D" },
// //   { bg: "#FBEAF0", fg: "#993556" },
// //   { bg: "#EEEDFE", fg: "#534AB7" },
// // ];

// // export default function Home() {
// //   const [description, setDescription] = useState("");
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState<string | null>(null);
// //   const [result, setResult] = useState<ApiResponse | null>(null);
// //   const [showResults, setShowResults] = useState(false);

// //   async function handleSubmit(e: React.FormEvent) {
// //     e.preventDefault();
// //     if (!description.trim()) return;

// //     setLoading(true);
// //     setError(null);
// //     setShowResults(false);
// //     setResult(null);

// //     try {
// //       const res = await fetch(`${API_URL}/check-eligibility`, {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify({ description }),
// //       });

// //       if (!res.ok) throw new Error(`Server responded with ${res.status}`);

// //       const data: ApiResponse = await res.json();
// //       setResult(data);
// //       // small delay so the fade-in transition is visible
// //       setTimeout(() => setShowResults(true), 50);
// //     } catch (err) {
// //       setError(
// //         err instanceof Error ? err.message : "Something went wrong. Please try again."
// //       );
// //     } finally {
// //       setLoading(false);
// //     }
// //   }

// //   return (
// //     <main className="min-h-screen px-4 py-12">
// //       <div className="mx-auto max-w-2xl text-center">
// //         <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-700">
// //           Eligibility navigator
// //         </span>
// //         <h1 className="mt-4 text-2xl font-medium text-neutral-900">
// //           Which schemes can you claim?
// //         </h1>
// //         <p className="mx-auto mt-2 max-w-md text-sm text-neutral-600">
// //           Describe your income, state, occupation, age, and family in your own
// //           words.
// //         </p>

// //         <form onSubmit={handleSubmit} className="mt-8 text-left">
// //           <textarea
// //             value={description}
// //             onChange={(e) => setDescription(e.target.value)}
// //             placeholder="e.g. I am a 45 year old daily wage worker in Tamil Nadu, earn about 15000 a month, have 4 people in my family"
// //             rows={3}
// //             className="w-full rounded-lg border border-neutral-200 bg-white p-3 text-sm outline-none transition-colors focus:border-neutral-400"
// //           />
// //           <div className="mt-4 text-center">
// //             <button
// //               type="submit"
// //               disabled={loading}
// //               className="rounded-full bg-neutral-900 px-7 py-2.5 text-sm font-medium text-white transition-transform active:scale-95 disabled:opacity-50"
// //             >
// //               {loading ? "Checking..." : "Check eligibility"}
// //             </button>
// //           </div>
// //         </form>

// //         {error && (
// //           <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
// //             {error}
// //           </div>
// //         )}

// //         {result && (
// //           <div
// //             className={`mt-10 space-y-3 text-left transition-all duration-500 ${
// //               showResults ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
// //             }`}
// //           >
// //             {result.final_results.length === 0 && (
// //               <p className="text-center text-sm text-neutral-500">
// //                 No matching schemes were found based on what you told us.
// //               </p>
// //             )}

// //             {result.final_results.map((r, i) => {
// //               const eligible = r.show_as === "confirmed_match";
// //               const color = ICON_COLORS[i % ICON_COLORS.length];
// //               return (
// //                 <div
// //                   key={i}
// //                   className="rounded-xl border border-neutral-200 bg-white p-5 transition-transform hover:-translate-y-0.5 hover:border-neutral-300"
// //                 >
// //                   <div className="flex items-center justify-between gap-3">
// //                     <div className="flex items-center gap-3">
// //                       <div
// //                         className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-medium"
// //                         style={{ backgroundColor: color.bg, color: color.fg }}
// //                       >
// //                         {r.scheme_name.charAt(0).toUpperCase()}
// //                       </div>
// //                       <h3 className="font-medium capitalize text-neutral-900">
// //                         {r.scheme_name.replace(/_/g, " ")}
// //                       </h3>
// //                     </div>
// //                     <span
// //                       className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
// //                         eligible
// //                           ? "bg-green-50 text-green-700"
// //                           : "bg-amber-50 text-amber-700"
// //                       }`}
// //                     >
// //                       {eligible ? "Eligible match" : "Verify locally"}
// //                     </span>
// //                   </div>
// //                   <p className="mt-3 text-sm leading-relaxed text-neutral-600">
// //                     {r.plain_language_summary}
// //                   </p>
// //                   <div className="mt-3 flex gap-4 border-t border-neutral-100 pt-3 font-mono text-[11px] text-neutral-400">
// //                     <span>Confidence {(r.confidence * 100).toFixed(0)}%</span>
// //                     <span>Source: {r.citation}</span>
// //                   </div>
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         )}
// //       </div>
// //     </main>
// //   );
// // }


// "use client";

// import { useState } from "react";

// type FinalResult = {
//   scheme_name: string;
//   show_as: "confirmed_match" | "verify_with_local_office" | "not_shown";
//   plain_language_summary: string;
//   citation: string;
//   confidence: number;
// };

// type ApiResponse = {
//   profile: Record<string, unknown>;
//   final_results: FinalResult[];
//   audit_log: unknown[];
// };

// const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

// export default function Home() {
//   const [description, setDescription] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [result, setResult] = useState<ApiResponse | null>(null);
//   const [showResults, setShowResults] = useState(false);

//   async function handleSubmit(e: React.FormEvent) {
//     e.preventDefault();
//     if (!description.trim()) return;

//     setLoading(true);
//     setError(null);
//     setShowResults(false);
//     setResult(null);

//     try {
//       const res = await fetch(`${API_URL}/check-eligibility`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ description }),
//       });
//       if (!res.ok) throw new Error(`Server responded with ${res.status}`);
//       const data: ApiResponse = await res.json();
//       setResult(data);
//       setTimeout(() => setShowResults(true), 50);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="min-h-screen bg-[#0a0d14]">
//       {/* Nav */}
//       <nav className="flex items-center justify-between border-b border-white/10 px-6 py-4">
//         <div className="flex items-center gap-2">
//           <div className="flex h-7 w-7 items-center justify-center rounded-md bg-cyan-400/10 text-cyan-400">
//             ⚖
//           </div>
//           <span className="text-sm font-semibold text-white">Scheme Navigator</span>
//         </div>
//         <span className="text-xs text-gray-500">Multi-agent RAG system</span>
//       </nav>

//       {/* Hero */}
//       <div className="mx-auto max-w-2xl px-6 pt-16 text-center">
//         <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/5 px-3 py-1 text-[11px] font-medium tracking-wide text-cyan-400">
//           Powered by LangGraph · RAG · Multi-Agent Reasoning
//         </span>
//         <h1 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
//           Know your <span className="text-cyan-400">rights</span>. Instantly.
//         </h1>
//         <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-gray-400">
//           Describe your income, state, occupation, age, and family details.
//           We&apos;ll check real government scheme rules and tell you exactly
//           what you qualify for.
//         </p>
//       </div>

//       {/* Form */}
//       <div className="mx-auto max-w-2xl px-6 pt-10">
//         <form onSubmit={handleSubmit}>
//           <textarea
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             placeholder="e.g. I am a 45 year old daily wage worker in Tamil Nadu, earn about 15000 a month, have 4 people in my family"
//             rows={3}
//             className="w-full rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-gray-200 outline-none transition-all placeholder:text-gray-500 focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/30"
//           />
//           <div className="mt-4 text-center">
//             <button
//               type="submit"
//               disabled={loading}
//               className="rounded-full bg-cyan-400 px-8 py-2.5 text-sm font-semibold text-[#0a0d14] transition-transform hover:bg-cyan-300 active:scale-95 disabled:opacity-50"
//             >
//               {loading ? "Checking..." : "Run Eligibility Check"}
//             </button>
//           </div>
//         </form>

//         {error && (
//           <div className="mt-6 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
//             {error}
//           </div>
//         )}

//         {result && (
//           <div
//             className={`mt-10 space-y-3 pb-16 transition-all duration-500 ${
//               showResults ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
//             }`}
//           >
//             {result.final_results.length === 0 && (
//               <p className="text-center text-sm text-gray-500">
//                 No matching schemes were found based on what you told us.
//               </p>
//             )}

//             {result.final_results.map((r, i) => {
//               const eligible = r.show_as === "confirmed_match";
//               return (
//                 <div
//                   key={i}
//                   className="rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:border-cyan-400/30 hover:bg-white/[0.05]"
//                 >
//                   <div className="flex items-center justify-between gap-3">
//                     <h3 className="text-sm font-semibold capitalize text-white">
//                       {r.scheme_name.replace(/_/g, " ")}
//                     </h3>
//                     <span
//                       className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-medium ${
//                         eligible
//                           ? "bg-emerald-400/10 text-emerald-400"
//                           : "bg-amber-400/10 text-amber-400"
//                       }`}
//                     >
//                       {eligible ? "Eligible match" : "Verify locally"}
//                     </span>
//                   </div>
//                   <p className="mt-3 text-sm leading-relaxed text-gray-400">
//                     {r.plain_language_summary}
//                   </p>
//                   <div className="mt-3 flex gap-4 border-t border-white/5 pt-3 font-mono text-[11px] text-gray-500">
//                     <span>Confidence {(r.confidence * 100).toFixed(0)}%</span>
//                     <span>Source: {r.citation}</span>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import Link from "next/link";
import Nav from "./components/Nav";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a0d14]">
      <Nav />

      <div className="mx-auto max-w-2xl px-6 pt-24 text-center">
        <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-400/5 px-3 py-1 text-[11px] font-medium tracking-wide text-cyan-400">
          Powered by LangGraph · RAG · Multi-Agent Reasoning
        </span>
        <h1 className="mt-5 text-4xl font-bold text-white sm:text-5xl">
          Know your <span className="text-cyan-400">rights</span>. Instantly.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-gray-400">
          Describe yourself in plain language. Our multi-agent system checks
          real government scheme rules and tells you exactly what you
          qualify for — citing every claim, flagging anything uncertain.
        </p>
        <Link
          href="/check"
          className="mt-8 inline-block rounded-full bg-cyan-400 px-8 py-3 text-sm font-semibold text-[#0a0d14] transition-transform hover:bg-cyan-300 active:scale-95"
        >
          Launch Console →
        </Link>
      </div>

      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 px-6 py-24 sm:grid-cols-2">
        {[
          ["Profile Extraction", "Turns your free-text description into structured facts — without guessing what you didn't say."],
          ["Scheme Retrieval (RAG)", "Searches real government scheme documents to find candidate matches."],
          ["Eligibility Reasoning", "Checks your facts against each scheme's actual stated criteria — never assumes."],
          ["Confidence Router", "Shows confirmed matches directly, flags uncertain ones for local office verification."],
        ].map(([title, desc]) => (
          <div key={title} className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
            <h3 className="text-sm font-semibold text-white">{title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-gray-400">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}