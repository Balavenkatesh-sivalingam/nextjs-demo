import Link from "next/link";
import { DUMMYJSON_API_BASE_URL } from "@/lib/api-config";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
};

type ProductsResponse = {
  products: Product[];
};

export const metadata = {
  title: "ISR Demo | Next.js Concept Lab",
  description: "A small page to understand Incremental Static Regeneration in App Router.",
};

async function getProducts(): Promise<ProductsResponse> {
  const response = await fetch(`${DUMMYJSON_API_BASE_URL}/products?limit=6`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch ISR demo products");
  }

  return response.json();
}

export default async function IsrDemoPage() {
  const data = await getProducts();
  const renderedAt = new Date().toISOString();

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="mb-2 text-sm uppercase tracking-[0.25em] text-cyan-400">
          Rendering Demo
        </p>

        <h1 className="mb-4 text-4xl font-bold">ISR Demo Page</h1>

        <p className="mb-3 max-w-3xl text-zinc-300">
          This page uses server-side fetching with a 60-second revalidation
          window. That means Next.js can serve a cached version first and refresh
          it after the interval.
        </p>

        <div className="mb-8 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-sm text-zinc-300">
            <span className="font-semibold text-white">Server rendered at:</span>{" "}
            {renderedAt}
          </p>
          <p className="mt-2 text-sm text-zinc-400">
            Refresh this page after about a minute and watch this timestamp change.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-cyan-400 hover:bg-zinc-800"
            >
              <h2 className="mb-2 text-lg font-semibold">{product.title}</h2>
              <p className="mb-1 text-sm text-zinc-400">
                Category: {product.category}
              </p>
              <p className="text-cyan-400 font-medium">${product.price}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}