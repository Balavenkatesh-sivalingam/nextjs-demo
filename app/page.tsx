export default function HomePage() {
  const sections = [
    "REST Products",
    "GraphQL Explorer",
    "Protected Demo Page",
    "Dynamic Product Details",
    "Loading / Error / Not Found UI",
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <section className="mx-auto flex max-w-5xl flex-col gap-10 px-6 py-16">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
            Next.js Concept Lab
          </p>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Learn modern Next.js by building a small demo project
          </h1>

          <p className="max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
            This mini app is not meant to be production-grade. It is a concept
            lab to practice App Router, server components, client components,
            REST, GraphQL, middleware, dynamic routing, loading states, error
            handling, and deployment.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {sections.map((section) => (
            <div
              key={section}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-white">{section}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                We will build this part step by step as we move through the
                project.
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}