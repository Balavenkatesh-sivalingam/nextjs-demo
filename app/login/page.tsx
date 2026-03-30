import Link from "next/link";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  const targetPath = from ?? "/protected";

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
        Demo Login
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
        This route is protected
      </h1>

      <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
        We are using a fake login flow only to understand route protection.
        Right now, the protected page only allows access when a demo token is
        present in the URL.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href={`${targetPath}?token=letmein`}
          className="rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
        >
          Enter Protected Page
        </Link>

        <Link
          href="/"
          className="rounded-full bg-slate-800 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-700"
        >
          Go Home
        </Link>
      </div>
    </main>
  );
}