import Link from "next/link";
import { DUMMYJSON_API_BASE_URL } from "@/lib/api-config";

type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
};

type ProductsResponse = {
  products: Product[];
};

async function getProducts(): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const response = await fetch(`${DUMMYJSON_API_BASE_URL}/products?limit=8`, {
  cache: "no-store",
});

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const data: ProductsResponse = await response.json();
  return data.products;
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ fail?: string }>;
}) {
  const { fail } = await searchParams;

  if (fail === "true") {
    throw new Error("Manual products route crash for learning");
  }

  const products = await getProducts();

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <div className="mb-8 space-y-3">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-400">
          REST API Demo
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Products
            </h1>
            <p className="mt-3 max-w-3xl text-slate-300">
              This page fetches product data from a REST API on the server and
              renders it in the UI.
            </p>
          </div>

          <Link
            href="/products?fail=true"
            className="rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Trigger Error UI
          </Link>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.id}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
                {product.category}
              </span>
              <span className="text-sm font-medium text-cyan-400">
                ⭐ {product.rating}
              </span>
            </div>

            <h2 className="text-lg font-semibold text-white">
              {product.title}
            </h2>

            <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
              {product.description}
            </p>

            <div className="mt-5 flex items-center justify-between">
              <p className="text-lg font-bold text-white">${product.price}</p>

              <Link
                href={`/products/${product.id}`}
                className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:opacity-90"
              >
                View Details
              </Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}