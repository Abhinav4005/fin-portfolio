import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { logger } from "./lib/logger";
import { authenticateToken, isTokenExpired } from "./lib/token";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("auth-token")?.value;

  if (!token) {
    logger.error("Unauthorized access - token missing");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const payload = authenticateToken(token);

  if (!payload || typeof payload.exp !== "number" || typeof payload.userId !== "string") {
    logger.error("Unauthorized access - token invalid or malformed");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isTokenExpired(payload.exp)) {
    logger.error("Unauthorized access - token expired");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/news/:path*"],
};
