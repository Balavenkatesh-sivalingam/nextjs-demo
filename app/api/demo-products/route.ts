import { NextResponse } from "next/server";
import { DUMMYJSON_API_BASE_URL } from "@/lib/api-config";

export async function GET() {
  try {
    const response = await fetch(`${DUMMYJSON_API_BASE_URL}/products?limit=6`, {
      cache: "no-store",
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: "Failed to fetch products from external API" },
        { status: 500 }
      );
    }

    const data = await response.json();

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: "Something went wrong while fetching demo products" },
      { status: 500 }
    );
  }
}