import Link from "next/link";

const featuredProducts = [
  { id: "1", label: "Static product 1" },
  { id: "2", label: "Static product 2" },
  { id: "3", label: "Static product 3" },
];

export const metadata = {
  title: "SSG Demo | Next.js Concept Lab",
  description: "A small page to understand static generation in the App Router.",
};

export default function SsgDemoIndexPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 text-sm uppercase tracking-[0.25em] text-cyan-400">
          Rendering Demo
        </p>

        <h1 className="mb-4 text-4xl font-bold">SSG Demo Page</h1>

        <p className="mb-8 max-w-3xl text-zinc-300">
          These links go to a small set of dynamic routes that are statically
          generated ahead of time using generateStaticParams().
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/ssg-demo/${product.id}`}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-cyan-400 hover:bg-zinc-800"
            >
              <h2 className="text-lg font-semibold">{product.label}</h2>
              <p className="mt-2 text-sm text-zinc-400">
                Open prerendered route /ssg-demo/{product.id}
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-sm text-zinc-300">
            After this step, also try opening{" "}
            <span className="font-semibold text-white">/ssg-demo/999</span> to
            see the non-generated path behavior.
          </p>
        </div>
      </div>
    </main>
  );
}