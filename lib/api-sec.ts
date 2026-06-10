import { NextRequest } from "next/server";

export function validateOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");

  // Allow requests from your domain
  const allowedOrigins = [
    "https://justcompare.ch",
    "https://www.justcompare.ch",
    "http://localhost:3000"
  ];

  // Check origin header
  if (origin && allowedOrigins.includes(origin)) {
    return true;
  }

  // Check referer header as fallback
  if (referer) {
    const refererUrl = new URL(referer);
    return allowedOrigins.some(
      (allowedOrigin) => refererUrl.origin === allowedOrigin
    );
  }

  return false;
}
