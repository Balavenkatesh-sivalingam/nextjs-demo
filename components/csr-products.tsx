"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
};

type ProductsResponse = {
  products: Product[];
};

export default function CsrProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/demo-products");

        if (!response.ok) {
          throw new Error("Failed to fetch products in the browser");
        }

        const data: ProductsResponse = await response.json();

        if (!ignore) {
          setProducts(data.products);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err instanceof Error ? err.message : "Something went wrong"
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
        <p className="text-zinc-300">Loading products in the browser...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-800 bg-red-950/40 p-6">
        <p className="font-medium text-red-400">Client-side fetch error</p>
        <p className="mt-2 text-sm text-red-300">{error}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <Link
          key={product.id}
          href={`/products/${product.id}`}
          className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 transition hover:border-cyan-400 hover:bg-zinc-800"
        >
          <h2 className="mb-2 text-lg font-semibold text-white">
            {product.title}
          </h2>
          <p className="mb-1 text-sm text-zinc-400">
            Category: {product.category}
          </p>
          <p className="font-medium text-cyan-400">${product.price}</p>
        </Link>
      ))}
    </div>
  );
}