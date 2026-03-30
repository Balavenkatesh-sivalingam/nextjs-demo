import { notFound } from "next/navigation";
import { DUMMYJSON_API_BASE_URL } from "@/lib/api-config";

type Product = {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  brand?: string;
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

async function getProduct(id: string): Promise<Product> {
  const response = await fetch(`${DUMMYJSON_API_BASE_URL}/products/${id}`);

  if (!response.ok) {
    notFound();
  }

  return response.json();
}

export default async function SsgProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-10 text-white">
      <div className="mx-auto max-w-3xl rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        <p className="mb-2 text-sm uppercase tracking-[0.25em] text-cyan-400">
          Static Product Route
        </p>

        <h1 className="mb-4 text-3xl font-bold">{product.title}</h1>

        <p className="mb-6 text-zinc-300">{product.description}</p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
            <p className="text-sm text-zinc-400">Product ID</p>
            <p className="mt-1 font-medium text-white">{product.id}</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
            <p className="text-sm text-zinc-400">Price</p>
            <p className="mt-1 font-medium text-cyan-400">${product.price}</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
            <p className="text-sm text-zinc-400">Category</p>
            <p className="mt-1 font-medium text-white">{product.category}</p>
          </div>

          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
            <p className="text-sm text-zinc-400">Brand</p>
            <p className="mt-1 font-medium text-white">
              {product.brand ?? "No brand"}
            </p>
          </div>
        </div>

        <p className="mt-6 text-sm text-zinc-400">
          This route is part of a small set generated ahead of time with
          generateStaticParams().
        </p>
      </div>
    </main>
  );
}