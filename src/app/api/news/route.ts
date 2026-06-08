import { NextRequest, NextResponse } from "next/server";
import { authenticateToken, isTokenExpired } from "@/lib/token";
import { getNews } from "@/services/news.service";
import { logger } from "@/lib/logger";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("auth-token")?.value;

  if (!token) {
    logger.error("News API: unauthorized request - token missing");
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const payload = authenticateToken(token);

  if (!payload || typeof payload.exp !== "number" || typeof payload.userId !== "string") {
    logger.error("News API: unauthorized request - token invalid");
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  if (isTokenExpired(payload.exp)) {
    logger.error("News API: unauthorized request - token expired");
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  const news = await getNews();
  return NextResponse.json(news);
}
