import Link from "next/link";

export default function Nav() {
  return (
    <nav className="flex items-center justify-between border-b border-white/10 px-6 py-4">
      <Link href="/" className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-cyan-400/10 text-cyan-400">
          ⚖
        </div>
        <span className="text-sm font-semibold text-white">Scheme Navigator</span>
      </Link>
      <div className="flex gap-6 text-xs text-gray-400">
        <Link href="/about" className="transition-colors hover:text-cyan-400">
          About
        </Link>
        <Link href="/technology" className="transition-colors hover:text-cyan-400">
          Technology
        </Link>
        <Link
          href="/check"
          className="rounded-full bg-cyan-400 px-4 py-1.5 font-medium text-[#0a0d14] transition-colors hover:bg-cyan-300"
        >
          Launch Console
        </Link>
      </div>
    </nav>
  );
}