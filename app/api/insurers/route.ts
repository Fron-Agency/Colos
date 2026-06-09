import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const location = searchParams.get("location");

  if (!location) {
    return NextResponse.json(
      { error: "Location required" },
      { status: 400 }
    );
  }

  const response = await fetch(
    `https://www.priminfo.admin.ch/de/praemien/insurers?location=${location}`
  );

  const data = await response.text();

  return new Response(data, {
    status: 200,
    headers: {
      "Content-Type": response.headers.get("content-type") || "text/html",
    },
  });
}