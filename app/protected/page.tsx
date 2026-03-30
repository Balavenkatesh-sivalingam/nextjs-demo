export default function ProtectedPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-400">
          Protected Demo Page
        </p>

        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          You passed the route protection check
        </h1>

        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
          This page is protected by <code>proxy.ts</code>. If the expected demo
          token is missing, Next.js redirects the request before this page is
          rendered.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-800 p-5">
            <p className="text-sm text-slate-400">What happened?</p>
            <p className="mt-2 font-medium text-white">
              The route guard allowed this request through.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-800 p-5">
            <p className="text-sm text-slate-400">Why it matters</p>
            <p className="mt-2 font-medium text-white">
              This is the same mental model used for auth-based redirects.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}