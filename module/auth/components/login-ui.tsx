"use client";

import Link from "next/link";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { signIn } from "@/lib/auth-client";

type DiffLine = { no: number; kind: "same" | "add" | "remove"; code: string };

const diff: DiffLine[] = [
  { no: 12, kind: "same", code: "async function getUser(id: string) {" },
  { no: 13, kind: "remove", code: "  return db.query(`SELECT * FROM users WHERE id = ${id}`);" },
  { no: 13, kind: "add", code: '  return db.query("SELECT * FROM users WHERE id = $1", [id]);' },
  { no: 14, kind: "same", code: "}" },
];

const lineStyle: Record<DiffLine["kind"], string> = {
  same: "text-zinc-400",
  add: "bg-emerald-400/10 text-emerald-200",
  remove: "bg-rose-400/10 text-rose-200",
};

const sign: Record<DiffLine["kind"], string> = { same: " ", add: "+", remove: "-" };

function ReviewCard() {
  return (
    <figure
      aria-label="Example review: CodeReviewer catches a SQL injection"
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d12]/80 shadow-2xl shadow-black/60 backdrop-blur"
    >
      <figcaption className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-xs text-zinc-400">
        <span className="font-mono">lib/users.ts</span>
        <span>Example review</span>
      </figcaption>

      <pre className="overflow-x-auto py-3 font-mono text-[12px] leading-6">
        {diff.map((line, i) => (
          <div key={i} className={`flex w-max min-w-full px-4 ${lineStyle[line.kind]}`}>
            <span className="w-7 shrink-0 select-none text-zinc-600">{line.no}</span>
            <span className="w-4 shrink-0 select-none">{sign[line.kind]}</span>
            <code>{line.code}</code>
          </div>
        ))}
      </pre>

      <div className="ch-comment m-3 rounded-xl border border-[#ffd9b8]/25 bg-[#ffd9b8]/[0.07] p-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#ffd9b8]">
          <span className="size-4 rounded-full bg-[#ffd9b8]" />
          CodeReviewer
        </div>
        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
          The old query let anyone inject SQL through <code className="font-mono text-zinc-100">id</code>.
          Passing it as a parameter fixes that.
        </p>
      </div>
    </figure>
  );
}

const LoginUI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGithubLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { error } = await signIn.social({ provider: "github", callbackURL: "/" });
      if (error) throw new Error(error.message);
      
    } catch (err) {
      console.error("Login error:", err);
      setError("GitHub sign-in didn't start. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <main className="grid min-h-screen bg-[#07070a] text-zinc-100 lg:grid-cols-[1.25fr_1fr]">
      <style>{`
        @keyframes ch-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        @keyframes ch-drift { to { transform: translate(14%, 10%) scale(1.15); } }
        .ch-comment { animation: ch-rise .6s .7s ease-out both; }
        .ch-glow { animation: ch-drift 14s ease-in-out infinite alternate; }
        @media (prefers-reduced-motion: reduce) { .ch-comment, .ch-glow { animation: none; } }
      `}</style>

      {/* Left: brand and product story */}
      <section className="relative order-2 flex flex-col gap-10 overflow-hidden px-6 py-10 sm:px-12 lg:order-1 lg:justify-between lg:px-16">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="ch-glow absolute -left-40 -top-40 size-[34rem] rounded-full bg-[#ff9d5c]/20 blur-[120px]" />
          <div className="ch-glow absolute -bottom-48 right-0 size-[30rem] rounded-full bg-[#7c5cff]/20 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff14_1px,transparent_1px)] bg-[size:22px_22px] [mask-image:linear-gradient(to_bottom_right,black,transparent_75%)]" />
        </div>

        <div className="relative hidden items-center gap-3 text-xl font-bold lg:flex">
          <span className="size-8 rounded-full bg-[#ffd9b8]" />
          CodeReviewer
        </div>

        <div className="relative w-full max-w-xl">
          <h1 className="text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
            Cut code review time and bugs in half.
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-zinc-400">
            AI reviews on every pull request, so your team ships faster.
          </p>
          <div className="mt-10">
            <ReviewCard />
          </div>
        </div>

        <p className="relative hidden text-sm text-zinc-500 lg:block">
          Comments arrive right where you already work: your pull requests.
        </p>
      </section>

      {/* Right: sign in */}
      <section className="order-1 flex flex-col items-center justify-center border-white/10 bg-white/[0.02] px-6 py-14 lg:order-2 lg:border-l">
        <div className="w-full max-w-sm">
          <div className="mb-10 flex items-center gap-3 text-xl font-bold lg:hidden">
            <span className="size-8 rounded-full bg-[#ffd9b8]" />
            CodeReviewer
          </div>

          <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
          <p className="mt-2 text-zinc-400">Log in with your GitHub account.</p>

          <button
            type="button"
            onClick={handleGithubLogin}
            disabled={isLoading}
            aria-busy={isLoading}
            className="mt-8 flex h-12 w-full items-center justify-center gap-3 rounded-xl bg-zinc-100 font-semibold text-zinc-900 shadow-[0_0_40px_-8px_#ffd9b866] transition hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_0_50px_-6px_#ffd9b8aa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffd9b8] disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {isLoading ? (
              <span className="size-5 animate-spin rounded-full border-2 border-zinc-400 border-t-zinc-900" />
            ) : (
              <FaGithub aria-hidden className="size-5" />
            )}
            {isLoading ? "Opening GitHub…" : "Continue with GitHub"}
          </button>

          {error && (
            <p role="alert" className="mt-4 text-sm text-rose-300">
              {error}
            </p>
          )}

          <p className="mt-6 text-center text-sm text-zinc-400">
            New to CodeReviewer?{" "}
            <button
              type="button"
              onClick={handleGithubLogin}
              disabled={isLoading}
              className="font-semibold text-[#ffd9b8] hover:underline"
            >
              Sign up
            </button>
          </p>
          <p className="mt-3 text-center text-sm">
            <Link href="/self-hosted" className="font-semibold text-[#ffd9b8] hover:underline">
              Self-hosted services
            </Link>
          </p>

          <div className="mt-10 flex justify-center gap-6 border-t border-white/10 pt-6 text-xs text-zinc-500">
            <Link href="/terms" className="hover:text-zinc-300">Terms of use</Link>
            <Link href="/privacy" className="hover:text-zinc-300">Privacy policy</Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default LoginUI
