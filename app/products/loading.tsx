export default function ProductsLoading() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-8 space-y-3">
        <div className="h-4 w-32 animate-pulse rounded bg-slate-800" />
        <div className="h-10 w-56 animate-pulse rounded bg-slate-800" />
        <div className="h-5 w-full max-w-2xl animate-pulse rounded bg-slate-800" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div className="h-6 w-24 animate-pulse rounded-full bg-slate-800" />
              <div className="h-5 w-14 animate-pulse rounded bg-slate-800" />
            </div>

            <div className="h-6 w-40 animate-pulse rounded bg-slate-800" />
            <div className="mt-3 h-4 w-full animate-pulse rounded bg-slate-800" />
            <div className="mt-2 h-4 w-11/12 animate-pulse rounded bg-slate-800" />
            <div className="mt-2 h-4 w-9/12 animate-pulse rounded bg-slate-800" />

            <div className="mt-5 flex items-center justify-between">
              <div className="h-6 w-16 animate-pulse rounded bg-slate-800" />
              <div className="h-10 w-28 animate-pulse rounded-full bg-slate-800" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}