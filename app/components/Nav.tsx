import Link from "next/link";

export default function Nav() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center gap-8">
        <Link href="/" className="font-semibold text-zinc-900 hover:text-zinc-600">
          Home
        </Link>
        <Link href="/support" className="text-zinc-600 hover:text-zinc-900">
          Support
        </Link>
      </nav>
    </header>
  );
}
