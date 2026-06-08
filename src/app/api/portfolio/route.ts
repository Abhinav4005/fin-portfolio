import { NextRequest, NextResponse } from "next/server";
import { authenticateToken, isTokenExpired } from "@/lib/token";
import { getPortfolio } from "@/services/portfolio.services";
import { logger } from "@/lib/logger";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("auth-token")?.value;

  if (!token) {
    logger.error("Portfolio API: unauthorized request - token missing");
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const payload = authenticateToken(token);

  if (!payload || typeof payload.exp !== "number" || typeof payload.userId !== "string") {
    logger.error("Portfolio API: unauthorized request - token invalid");
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  if (isTokenExpired(payload.exp)) {
    logger.error("Portfolio API: unauthorized request - token expired");
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const portfolio = await getPortfolio();
  return NextResponse.json(portfolio);
}
