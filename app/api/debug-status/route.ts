import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const shouldFail = searchParams.get("fail") === "true";

  if (shouldFail) {
    console.error("Intentional debug failure from /api/debug-status");

    return NextResponse.json(
      {
        ok: false,
        message: "Intentional debug failure",
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Debug route is healthy",
    timestamp: new Date().toISOString(),
  });
}