import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
        404 State
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        We couldn&apos;t find that page
      </h1>

      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
        This can happen if the route does not exist or if a product ID is invalid.
        In our project, the product details page calls <code>notFound()</code>
        when the requested product is missing.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
        >
          Go Home
        </Link>

        <Link
          href="/products"
          className="rounded-full bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700"
        >
          View Products
        </Link>
      </div>
    </main>
  );
}