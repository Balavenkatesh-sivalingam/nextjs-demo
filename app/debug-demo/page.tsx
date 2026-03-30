import Link from "next/link";
import DebugStatusPanel from "@/components/debug-status-panel";

export const metadata = {
  title: "Debug Demo | Next.js Concept Lab",
  description: "A small page to understand debugging flow in a Next.js App Router project.",
};

export default function DebugDemoPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 text-sm uppercase tracking-[0.25em] text-cyan-400">
          Production Debugging Demo
        </p>

        <h1 className="mb-4 text-4xl font-bold">Debug Demo Page</h1>

        <p className="mb-6 max-w-3xl text-zinc-300">
          This page helps you practice how to inspect successful and failing
          requests. It also connects to the route-level error handling patterns
          you already built earlier in this project.
        </p>

        <div className="mb-8 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
          <h2 className="mb-3 text-xl font-semibold">What to inspect</h2>

          <ul className="space-y-2 text-sm text-zinc-300">
            <li>• Browser console for client-side logs and errors</li>
            <li>• Network tab for request URL, status code, and JSON response</li>
            <li>• Terminal for server-side logs from route handlers</li>
            <li>• Existing route-level error UI at /products?fail=true</li>
          </ul>

          <Link
            href="/products?fail=true"
            className="mt-5 inline-block rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-cyan-400 hover:text-white"
          >
            Revisit existing error boundary demo
          </Link>
        </div>

        <DebugStatusPanel />
      </div>
    </main>
  );
}