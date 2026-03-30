import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DUMMYJSON_API_BASE_URL } from "@/lib/api-config";

type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  brand?: string;
  stock: number;
  thumbnail: string;
};

async function getProduct(id: string): Promise<Product | null> {
  const response = await fetch(`${DUMMYJSON_API_BASE_URL}/products/${id}`, {
  cache: "no-store",
});
  if (!response.ok) {
    return null;
  }

  const data: Product = await response.json();
  return data;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | Next.js Concept Lab",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: `${product.title} | Next.js Concept Lab`,
    description: product.description,
  };
}

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <Link
        href="/products"
        className="inline-block rounded-full bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-700"
      >
        ← Back to Products
      </Link>

      <section className="mt-8 grid gap-8 rounded-3xl border border-slate-800 bg-slate-900 p-8 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-slate-800 bg-slate-950">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>

        <div>
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-300">
              {product.category}
            </span>
            <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs text-cyan-300">
              ID: {product.id}
            </span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {product.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
            {product.description}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-800 p-4">
              <p className="text-sm text-slate-400">Price</p>
              <p className="mt-2 text-xl font-bold text-white">
                ${product.price}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-800 p-4">
              <p className="text-sm text-slate-400">Rating</p>
              <p className="mt-2 text-xl font-bold text-white">
                ⭐ {product.rating}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-800 p-4">
              <p className="text-sm text-slate-400">Stock</p>
              <p className="mt-2 text-xl font-bold text-white">
                {product.stock}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-slate-800 p-4">
            <p className="text-sm text-slate-400">Brand</p>
            <p className="mt-2 text-base font-medium text-white">
              {product.brand ?? "No brand data"}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}