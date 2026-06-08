import { NextRequest, NextResponse } from "next/server";
import { authenticateToken } from "@/lib/token";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("auth-token")?.value;
  if (!token) {
    return NextResponse.json({ email: null }, { status: 401 });
  }

  const payload = authenticateToken(token);
  if (!payload) {
    return NextResponse.json({ email: null }, { status: 401 });
  }

  return NextResponse.json({ email: payload.email });
}
