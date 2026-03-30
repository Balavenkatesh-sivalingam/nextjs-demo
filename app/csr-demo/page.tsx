import CsrProducts from "@/components/csr-products";

export const metadata = {
  title: "CSR Demo | Next.js Concept Lab",
  description: "A small page to understand client-side rendering in Next.js.",
};

export default function CsrDemoPage() {
  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 text-sm uppercase tracking-[0.25em] text-cyan-400">
          Rendering Demo
        </p>

        <h1 className="mb-4 text-4xl font-bold">CSR Demo Page</h1>

        <p className="mb-8 max-w-3xl text-zinc-300">
          This page renders a Client Component that fetches data in the browser
          after the page loads. That is the basic client-side rendering mental
          model in React and Next.js.
        </p>

        <CsrProducts />
      </div>
    </main>
  );
}