"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function ProductsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Products segment error:", error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-400">
        Error Boundary
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        Something went wrong in Products
      </h1>

      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
        This screen is rendered by <code>app/products/error.tsx</code>. It
        catches unexpected runtime errors for the Products route segment and its
        nested routes.
      </p>

      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
        Error message: {error.message}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={() => reset()}
          className="rounded-full bg-rose-500 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Try reset()
        </button>

        <Link
          href="/products"
          className="rounded-full bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700"
        >
          Go to safe Products page
        </Link>
      </div>
    </main>
  );
}